import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';

interface FormattedTextProps {
  text: string;
  /** Render short single-line answers in bold (e.g. "x = 5" in Answer Mode). */
  boldShort?: boolean;
  /** Optional className for non-letter plain text. */
  className?: string;
  /** Optional trailing element inside the paragraph (e.g. streaming cursor). */
  trailing?: React.ReactNode;
  /** Show a copy button on formatted letter paper sheets. */
  showLetterCopy?: boolean;
}

interface ParsedLetter {
  introNote: string;
  senderLines: string[];
  dateLine: string;
  recipientLines: string[];
  salutation: string;
  subjectHeading: string;
  bodyParagraphs: string[];
  closing: string;
  signatureLines: string[];
  outroNote: string;
}

const SALUTATION_RE =
  /^(dear\s+(?:sir\s*\/\s*madam|sir|madam|mr\.?|mrs\.?|ms\.?|dr\.?|prof\.?|editor|principal|manager|director|head|chairman|commissioner|minister|hon\.?|uncle|aunt|aunty|cousin|mum|mom|dad|mother|father|friend|brother|sister|grandma|grandpa|penfriend|[a-z][a-z\s.'’-]{0,40})[,:]?)$/i;

const CLOSING_RE =
  /^(yours\s+(?:faithfully|sincerely|affectionately|truly|lovingly|ever|obediently|respectfully)|with\s+(?:love|best\s+wishes|warm\s+regards|regards)|best\s+regards|kind\s+regards|warm\s+regards|your\s+(?:loving|affectionate|dear|dutiful|obedient|sincere|faithful)?\s*(?:friend|son|daughter|brother|sister|cousin|nephew|niece|student|pupil|child|penfriend))[,.!]?$/i;

const DATE_RE =
  /^(?:\[?\s*(?:your\s+)?date\s*\]?|\d{1,2}(?:st|nd|rd|th)?\s+(?:jan|feb|mar|apr|may|jun|jul|aug|sep|sept|oct|nov|dec)[a-z]*,?\s+\d{4}|(?:jan|feb|mar|apr|may|jun|jul|aug|sep|sept|oct|nov|dec)[a-z]*\s+\d{1,2}(?:st|nd|rd|th)?,?\s+\d{4}|\d{1,2}[/-]\d{1,2}[/-]\d{2,4})$/i;

function looksLikeLetter(raw: string): boolean {
  const hasGreeting = /\bdear\s+(?:sir|madam|mr\.?|mrs\.?|ms\.?|dr\.?|prof\.?|the\s+|editor|principal|manager|director|[a-z][a-z\s.'’-]{0,30})[,:]/i.test(
    raw
  );
  const hasClosing =
    /\b(?:yours\s+(?:faithfully|sincerely|affectionately|truly|lovingly|ever|obediently|respectfully)|your\s+(?:loving|affectionate|dear)?\s*(?:friend|son|daughter|brother|sister|cousin|nephew|niece|student|pupil))\b/i.test(
      raw
    );
  return hasGreeting && hasClosing;
}

/**
 * If a letter arrived flattened onto one line, insert clean line breaks around
 * standard Nigerian English letter landmarks so it still renders neatly.
 */
function ensureLetterBreaks(raw: string): string {
  const cleaned = raw.replace(/\r\n/g, '\n').trim();
  const nonEmptyLines = cleaned.split('\n').filter((l) => l.trim().length > 0);
  if (nonEmptyLines.length >= 6) return cleaned;

  let text = cleaned;
  // Separate placeholder address and date
  text = text.replace(/(\[[^\]]*address[^\]]*\])\s+(\[[^\]]*date[^\]]*\])/gi, '$1\n$2\n\n');
  // Separate date from recipient
  text = text.replace(/(\[[^\]]*date[^\]]*\])\s+(?=(?:the\s+|hr\s+|human\s+|principal|manager|editor|director|dear\s+))/gi, '$1\n\n');
  // Put Dear ... on its own paragraph
  text = text.replace(
    /\s*(dear\s+(?:sir\s*\/\s*madam|sir|madam|mr\.?|mrs\.?|ms\.?|dr\.?|prof\.?|[a-z][a-z\s.'’-]{0,25})[,:])\s*/gi,
    '\n\n$1\n\n'
  );
  // Put ALL-CAPS formal letter heading on its own paragraph (handles sentences starting with "I " or Capitalized word)
  text = text.replace(
    /(dear\s+[^\n]+[,:]\s+)([A-Z][A-Z0-9\s,'’&():./-]{5,90}?)(?=\s+(?:I\s+[a-z]|[A-Z][a-z]))/g,
    '$1\n\n$2\n\n'
  );
  // Put closing phrase on its own paragraph
  text = text.replace(
    /\s*((?:yours\s+(?:faithfully|sincerely|affectionately|truly|lovingly|ever|obediently|respectfully)|your\s+(?:loving|affectionate|dear)?\s*(?:friend|son|daughter|brother|sister|cousin|nephew|niece))[,.]?)\s*/gi,
    '\n\n$1\n'
  );
  // Separate bracketed signature and name placeholders
  text = text.replace(/(\[[^\]]*signature[^\]]*\])\s+(\[[^\]]*name[^\]]*\])/gi, '$1\n$2');
  return text.replace(/\n{3,}/g, '\n\n').trim();
}

function stripSimpleMarkdown(line: string): string {
  return line
    .replace(/^\s*#{1,6}\s+/, '')
    .replace(/<\/?u>/gi, '')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/__([^_]+)__/g, '$1')
    .replace(/^>\s?/, '')
    .trim();
}

function isHeadingLine(line: string): boolean {
  const clean = stripSimpleMarkdown(line).replace(/^[*_]+|[*_]+$/g, '').trim();
  if (clean.length < 4 || clean.length > 110) return false;
  if (/^(?:re|subject|title)\s*:/i.test(clean)) return true;
  const letters = clean.replace(/[^a-zA-Z]/g, '');
  if (letters.length < 4) return false;
  const upperCount = (clean.match(/[A-Z]/g) || []).length;
  return upperCount / letters.length >= 0.85 && !clean.endsWith('?');
}

function parseLetter(raw: string): ParsedLetter | null {
  if (!looksLikeLetter(raw)) return null;

  const normalized = ensureLetterBreaks(raw);
  const rawLines = normalized.split('\n').map((l) => stripSimpleMarkdown(l));

  // Find salutation line index
  let salutationIdx = -1;
  for (let i = 0; i < rawLines.length; i++) {
    const l = rawLines[i];
    if (l && SALUTATION_RE.test(l)) {
      salutationIdx = i;
      break;
    }
  }
  if (salutationIdx === -1) return null;

  // Find closing line index after salutation
  let closingIdx = -1;
  for (let i = salutationIdx + 1; i < rawLines.length; i++) {
    const l = rawLines[i];
    if (l && CLOSING_RE.test(l)) {
      closingIdx = i;
      break;
    }
  }
  if (closingIdx === -1) return null;

  // Split header (lines before salutation) into optional intro note, sender block, date, recipient block
  const headerRaw = rawLines.slice(0, salutationIdx);
  // Group consecutive non-empty lines into blocks
  const headerBlocks: string[][] = [];
  let current: string[] = [];
  for (const line of headerRaw) {
    if (!line) {
      if (current.length) {
        headerBlocks.push(current);
        current = [];
      }
    } else {
      current.push(line);
    }
  }
  if (current.length) headerBlocks.push(current);

  let introNote = '';
  let senderLines: string[] = [];
  let dateLine = '';
  let recipientLines: string[] = [];

  // Strip a leading label/explanation line if present (e.g. "Formal Letter:" or "Here is a sample letter:")
  while (headerBlocks.length > 1) {
    const first = headerBlocks[0].join(' ');
    if (
      headerBlocks[0].length === 1 &&
      (/[:.]$/.test(first) && /(letter|format|example|sample|model|below|structure|answer)/i.test(first))
    ) {
      introNote = introNote ? `${introNote}\n${first}` : first;
      headerBlocks.shift();
    } else {
      break;
    }
  }

  if (headerBlocks.length === 1) {
    // Either sender address (+ date) OR sender + date + recipient in one block
    const block = headerBlocks[0];
    const dateIdx = block.findIndex((l) => DATE_RE.test(l));
    if (dateIdx !== -1) {
      senderLines = block.slice(0, dateIdx);
      dateLine = block[dateIdx];
      recipientLines = block.slice(dateIdx + 1);
    } else {
      senderLines = block;
    }
  } else if (headerBlocks.length === 2) {
    const b0 = headerBlocks[0];
    const b1 = headerBlocks[1];
    const b0DateIdx = b0.findIndex((l) => DATE_RE.test(l));
    if (b0DateIdx !== -1) {
      senderLines = b0.slice(0, b0DateIdx);
      dateLine = b0[b0DateIdx];
      recipientLines = b0.slice(b0DateIdx + 1).concat(b1);
    } else if (b1.length === 1 && DATE_RE.test(b1[0])) {
      senderLines = b0;
      dateLine = b1[0];
    } else {
      senderLines = b0;
      recipientLines = b1;
    }
  } else if (headerBlocks.length >= 3) {
    senderLines = headerBlocks[0];
    if (headerBlocks[1].length === 1 && DATE_RE.test(headerBlocks[1][0])) {
      dateLine = headerBlocks[1][0];
      recipientLines = headerBlocks.slice(2).flat();
    } else {
      const dIdx = headerBlocks[0].findIndex((l) => DATE_RE.test(l));
      if (dIdx !== -1) {
        senderLines = headerBlocks[0].slice(0, dIdx);
        dateLine = headerBlocks[0][dIdx];
        recipientLines = headerBlocks.slice(1).flat();
      } else {
        dateLine = headerBlocks[1][0] || '';
        recipientLines = headerBlocks.slice(1).flat().slice(dateLine ? 1 : 0);
      }
    }
  }

  // Body (between salutation and closing)
  const bodySlice = rawLines.slice(salutationIdx + 1, closingIdx);
  const bodyBlocks: string[] = [];
  let para: string[] = [];
  for (const line of bodySlice) {
    if (!line) {
      if (para.length) {
        bodyBlocks.push(para.join(' '));
        para = [];
      }
    } else if (isHeadingLine(line) && bodyBlocks.length === 0 && para.length === 0) {
      bodyBlocks.push(line);
    } else {
      para.push(line);
    }
  }
  if (para.length) bodyBlocks.push(para.join(' '));

  let subjectHeading = '';
  let bodyParagraphs = bodyBlocks;
  if (bodyBlocks.length > 1 && isHeadingLine(bodyBlocks[0])) {
    subjectHeading = bodyBlocks[0].replace(/^[*_]+|[*_]+$/g, '').trim();
    bodyParagraphs = bodyBlocks.slice(1);
  }

  // Footer (after closing)
  const footerLines = rawLines.slice(closingIdx + 1);
  const sigLines: string[] = [];
  const outroLines: string[] = [];
  let seenBlankAfterSig = false;
  for (const line of footerLines) {
    if (!line) {
      if (sigLines.length > 0) seenBlankAfterSig = true;
      continue;
    }
    if (seenBlankAfterSig && (line.length > 48 || /^(?:note|tip|key|explanation|why|check|practice|remember)\b/i.test(line))) {
      outroLines.push(line);
    } else if (outroLines.length > 0) {
      outroLines.push(line);
    } else if (sigLines.length < 3) {
      sigLines.push(line);
    } else {
      outroLines.push(line);
    }
  }

  if (bodyParagraphs.length === 0) return null;

  return {
    introNote,
    senderLines,
    dateLine,
    recipientLines,
    salutation: rawLines[salutationIdx],
    subjectHeading,
    bodyParagraphs,
    closing: rawLines[closingIdx],
    signatureLines: sigLines,
    outroNote: outroLines.join('\n'),
  };
}

function renderInlineBold(text: string): React.ReactNode {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={idx} className="font-semibold text-[#0B2545]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

function LetterPaper({ letter, rawText, showCopy }: { letter: ParsedLetter; rawText: string; showCopy: boolean }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(rawText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard may be unavailable inside restricted iframes
    }
  };

  const hasTwoAddresses = letter.recipientLines.length > 0;

  return (
    <div className="space-y-3">
      {letter.introNote && (
        <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-line">{renderInlineBold(letter.introNote)}</p>
      )}

      <div className="relative bg-white border border-slate-200 rounded-xl p-5 sm:p-7 shadow-xs text-[#0B2545] text-[13.5px] sm:text-sm leading-relaxed font-normal">
        <div className="flex items-center justify-between gap-2 pb-3 mb-4 border-b border-slate-100">
          <span className="text-[11px] font-semibold tracking-wide text-[#0F3A73]">
            {hasTwoAddresses ? 'Formal Letter Format' : 'Informal Letter Format'}
          </span>
          {showCopy && (
            <button
              type="button"
              onClick={() => void handleCopy()}
              className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500 hover:text-[#0B57D0] cursor-pointer"
              aria-label="Copy formatted letter"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? 'Copied' : 'Copy Letter'}
            </button>
          )}
        </div>

        {/* 1. Sender's Address & Date (top right) */}
        {(letter.senderLines.length > 0 || letter.dateLine) && (
          <div className="flex justify-end mb-5">
            <div className="text-left max-w-[75%] sm:max-w-[55%] space-y-0.5">
              {letter.senderLines.map((line, i) => (
                <p key={i}>{line}</p>
              ))}
              {letter.dateLine && <p className={letter.senderLines.length > 0 ? 'pt-1.5 font-medium' : 'font-medium'}>{letter.dateLine}</p>}
            </div>
          </div>
        )}

        {/* 2. Recipient's Address (left, formal letters only) */}
        {letter.recipientLines.length > 0 && (
          <div className="text-left mb-5 space-y-0.5">
            {letter.recipientLines.map((line, i) => (
              <p key={i}>{line}</p>
            ))}
          </div>
        )}

        {/* 3. Salutation */}
        <p className="mb-3">{letter.salutation}</p>

        {/* 4. Subject Heading (centered, bold, underlined for formal letters) */}
        {letter.subjectHeading && (
          <h4 className="text-center font-bold underline underline-offset-4 decoration-[#0B2545]/70 my-4 tracking-wide text-[13px] sm:text-sm">
            {letter.subjectHeading}
          </h4>
        )}

        {/* 5. Body Paragraphs */}
        <div className="space-y-3.5 text-left">
          {letter.bodyParagraphs.map((para, i) => (
            <p key={i} className="leading-relaxed">
              {renderInlineBold(para)}
            </p>
          ))}
        </div>

        {/* 6. Closing, Signature, Name (bottom right) */}
        <div className="flex justify-end mt-6">
          <div className="text-left min-w-[140px] sm:min-w-[180px] space-y-1">
            <p>{letter.closing}</p>
            {letter.signatureLines.length > 0 && (
              <div className="pt-2 space-y-1">
                {letter.signatureLines.map((line, i) => (
                  <p key={i} className={i === 0 && /signature/i.test(line) ? 'italic text-slate-500 text-xs py-1' : 'font-medium'}>
                    {line}
                  </p>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {letter.outroNote && (
        <div className="text-xs sm:text-sm text-slate-700 leading-relaxed whitespace-pre-line pt-1">
          {renderInlineBold(letter.outroNote)}
        </div>
      )}
    </div>
  );
}

/**
 * Smart academic response renderer:
 * - Renders formal/informal English letters with proper Nigerian curriculum layout
 *   (sender address & date on the right, recipient on the left, underlined heading,
 *   spaced body paragraphs, closing & signature on the right).
 * - Preserves line breaks, paragraphs, and clean inline bolding for all other answers.
 */
export function FormattedText({
  text,
  boldShort = false,
  className = '',
  trailing,
  showLetterCopy = true,
}: FormattedTextProps) {
  const parsedLetter = parseLetter(text);
  if (parsedLetter) {
    return (
      <>
        <LetterPaper letter={parsedLetter} rawText={text} showCopy={showLetterCopy} />
        {trailing}
      </>
    );
  }

  const normalized = text.replace(/\r\n/g, '\n').trim();
  const isShort = boldShort && !normalized.includes('\n') && normalized.length <= 140;

  if (isShort) {
    return (
      <p className={`text-sm font-bold text-[#0B2545] leading-relaxed ${className}`}>
        {renderInlineBold(normalized)}
        {trailing}
      </p>
    );
  }

  const blocks = normalized.split(/\n{2,}/);
  return (
    <div className={`space-y-2.5 text-sm leading-relaxed text-[#0B2545] ${className}`}>
      {blocks.map((block, bIdx) => (
        <p key={bIdx} className="whitespace-pre-line">
          {renderInlineBold(block)}
          {bIdx === blocks.length - 1 ? trailing : null}
        </p>
      ))}
    </div>
  );
}
