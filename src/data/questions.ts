import { VivaQuestion } from '../types';

export const VIVA_QUESTIONS: VivaQuestion[] = [
  {
    id: 1,
    question: "What is LaTeX?",
    answer: "LaTeX is a high-quality typesetting system designed for technical and scientific documentation. It operates as a document preparation system rather than a word processor, using markup language to structure text.",
    category: "basics"
  },
  {
    id: 2,
    question: "Who developed LaTeX and when?",
    answer: "Leslie Lamport developed LaTeX in the early 1980s to make the TeX typesetting system more accessible to general users.",
    category: "basics"
  },
  {
    id: 3,
    question: "On what system is LaTeX built?",
    answer: "It is built on top of the TeX typesetting system, which was developed by Donald Knuth in 1978.",
    category: "basics"
  },
  {
    id: 4,
    question: "What is the key advantage of LaTeX over standard word processors (WYSIWYG)?",
    answer: "LaTeX separation of content from presentation allows writers to focus purely on content. It automates section numbers, page layouts, cross-references, table of contents, index generation, and handles complex mathematical notations with unmatched programmatic precision.",
    category: "basics"
  },
  {
    id: 5,
    question: "Name a few key features of LaTeX.",
    answer: "Professional typesetting quality, absolute layout consistency across device frameworks, automated bibliography/index/table of contents generation, high-level customizability, cross-platform availability, and vibrant open-source library support (TikZ, Amsthm, Algorithms).",
    category: "basics"
  },
  {
    id: 6,
    question: "Is LaTeX open-source?",
    answer: "Yes, LaTeX is completely free and open-source, licensed under the LaTeX Project Public License (LPPL).",
    category: "basics"
  },
  {
    id: 7,
    question: "What kind of documents is LaTeX best suited for?",
    answer: "Technical documentations, academic journal papers, theses, dissertations, textbooks, slide presentations (Beamer), resumes, and any documents with elaborate mathematical equations or extensive bibliographies.",
    category: "basics"
  },
  {
    id: 8,
    question: "What is a LaTeX distribution?",
    answer: "A bundle compilation containing LaTeX binaries, compilers, critical engine systems, and thousands of packages (fonts, alignments, math styles). Examples include TeX Live, MiKTeX, and MacTeX.",
    category: "basics"
  },
  {
    id: 9,
    question: "Mention some core limitations or challenges of LaTeX.",
    answer: "A steep initial learning curve, difficulty in making arbitrary bespoke visual changes on-the-fly without altering style sheet macros, code-based input (no instant visual visual feedback without compiling), and a dependency on external compiler packages.",
    category: "basics"
  },
  {
    id: 10,
    question: "What is a .tex file?",
    answer: "It is the standard source code file extension where researchers write their document structures and input text using LaTeX markup syntax.",
    category: "basics"
  },
  {
    id: 11,
    question: "What command compiles LaTeX code to produce a PDF?",
    answer: "The command 'pdflatex filename.tex' compiles the markup package directly into a Portable Document Format (PDF) output.",
    category: "basics"
  },
  {
    id: 12,
    question: "What is the standard output format of a compiled LaTeX document?",
    answer: "Typically, a high-quality PDF. Historically, LaTeX could also output DVI (DeVice Independent) or PostScript format.",
    category: "basics"
  },
  {
    id: 13,
    question: "What is a LaTeX class (.cls) file?",
    answer: "A template style sheet file that defines the high-level geometric layouts, typography margins, chapter behaviors, and formatting rules of a document (e.g., article.cls, report.cls, IEEEtran.cls).",
    category: "basics"
  },
  {
    id: 14,
    question: "What does \\usepackage{...} do?",
    answer: "It loads specified style extensions or package packages to give the document extra capabilities (like including image support via graphicx, text color via xcolor, or geometry margins). Only declared inside the preamble.",
    category: "packages"
  },
  {
    id: 15,
    question: "What is the purpose of the 'geometry' package?",
    answer: "It provides a simple interface to manipulate page elements such as left/right margins, header/footer spacing, binding offsets, and page size triggers (e.g., \\usepackage[margin=1in]{geometry}).",
    category: "packages"
  },
  {
    id: 16,
    question: "What is the 'graphicx' package used for?",
    answer: "It is used for inserting, scaling, cropping, and rotating external graphical images or figures using the \\includegraphics command nested inside floats.",
    category: "packages"
  },
  {
    id: 17,
    question: "Name three desktop-based LaTeX editors components.",
    answer: "TeXmaker, TeXstudio, and TeXworks. They offer side-by-side editing and PDF compilers securely on local computers.",
    category: "basics"
  },
  {
    id: 18,
    question: "What is Overleaf?",
    answer: "Overleaf is a cloud-based, collaborative real-time LaTeX editor that allows hundreds of authors to write, compile, and share documents directly via a browser, eliminating the need to install local distributions.",
    category: "basics"
  },
  {
    id: 19,
    question: "What is the function of the amsmath and amssymb packages?",
    answer: "They are mathematical typesetting frameworks developed by the American Mathematical Society, providing symbol packages (align, equation, matrices, fractions, integral decorations, and complex notation structures).",
    category: "equations"
  },
  {
    id: 20,
    question: "How do you render a mathematical equation in 'display mode' vs 'inline mode'?",
    answer: "Inline mode typesets equations within the normal flow of a paragraph using '$ equation $' or '\\( ... \\)'. Display mode centers the formula as a standalone entity with a dedicated line using '\\begin{equation}' or '$$ equation $$'.",
    category: "equations"
  },
  {
    id: 21,
    question: "What does \\begin{align} do compared to \\begin{equation}?",
    answer: "While 'equation' displays a single line of math formula, 'align' allows multiple equations to align vertically using the '&=' alignment marker, automatically adding line-break identifiers. Requires amsmath.",
    category: "equations"
  },
  {
    id: 22,
    question: "How are multiple images/figures shown side-by-side?",
    answer: "By nestering individual '\\begin{subfigure}' environments side-by-side within a parent '\\begin{figure}' environment, leveraging the 'subcaption' package for sub-captions and labels.",
    category: "tables-figures"
  },
  {
    id: 23,
    question: "What do the commands \\hline and \\cline{i-j} do in tables?",
    answer: "\\hline draws a rigid horizontal division line spanning across the entire width of a table. \\cline{i-j} draws a selective horizontal divider spanning only across columns from number 'i' to 'j'.",
    category: "tables-figures"
  },
  {
    id: 24,
    question: "Explain the column specifiers 'l', 'c', and 'r' in the tabular environment.",
    answer: "They define the alignment of text cells inside a column: 'l' forces left-aligned content, 'c' forces centered layout, and 'r' forces right-alignment of text elements inside that specific vertical strip.",
    category: "tables-figures"
  },
  {
    id: 25,
    question: "What is the difference between article and report document classes?",
    answer: "'article' is designed for short manuscripts, technical writeups, or reports that do not contain 'chapters'. 'report' is optimized for large reports, theses, or books, supporting the hierarchical '\\chapter{}' layout.",
    category: "basics"
  },
  {
    id: 26,
    question: "How do you insert comments in LaTeX code?",
    answer: "To comment a single line, prepending a '%' sign excludes it from compile. For multi-line text, use '\\begin{comment}' and '\\end{comment}' environments provided by the 'comment' package.",
    category: "environments"
  },
  {
    id: 27,
    question: "What is the purpose of the 'fancyhdr' package?",
    answer: "It allows advanced customization of headers and footers, letting authors specify custom text, lines, and automatic page indices in the left, center, or right header and footer partitions.",
    category: "packages"
  },
  {
    id: 28,
    question: "What does the command \\renewcommand{\\thepage}{\\roman{page}} accomplish?",
    answer: "It overrides the default Arabic page numbering format (1, 2, 3...) to render page coordinates using small Roman numerals (i, ii, iii...), highly popular for prologue, abstract, and index tables.",
    category: "environments"
  },
  {
    id: 29,
    question: "What is a .bib file and why is it used?",
    answer: "A .bib file is a separate static database where bibliographic references are logged using structured entry fields (@article, @book, @misc) detailing author, title, journal, and publication year. It interacts with BibTeX to render citations on-the-fly.",
    category: "packages"
  },
  {
    id: 30,
    question: "Explain the role of the \\bibliographystyle{unsrt} command.",
    answer: "It sets the visual styling of citations and references. The style 'unsrt' orders citations strictly in the numerical order they appear inside the document text (e.g., citation [1] must be the first cited source in text), rather than sorting them alphabetically.",
    category: "packages"
  },
  {
    id: 31,
    question: "How do you load and utilize TikZ for drawing vector diagrams?",
    answer: "By adding '\\usepackage{tikz}' in the preamble alongside system library triggers like '\\usetikzlibrary{trees}'. Then, you plot vector shapes, custom nodes, branches, and arrows programmatic inside '\\begin{tikzpicture}' blocks.",
    category: "algorithms-tikz"
  },
  {
    id: 32,
    question: "What is the difference between \\newtheorem and \\theoremstyle in LaTeX amsthm?",
    answer: "\\newtheorem defines a novel numbered environment (like Theorem, Lemma, Corollary, Definition). \\theoremstyle sets the visual layout rules (like plain bold italic body, or plain roman body for definitions/remarks) governing that environment.",
    category: "environments"
  },
  {
    id: 33,
    question: "What is the advantage of using algorithms/algorithmic package over plain formatting?",
    answer: "It formats logic loops, conditions (if/else), inputs (Require), and outputs (Ensure) in normalized clean computing pseudocode layout, equipped with auto-adjust tracking line numbers and standardized horizontal guidelines.",
    category: "algorithms-tikz"
  },
  {
    id: 34,
    question: "Why is LaTeX preferred in academia over Microsoft Word?",
    answer: "It automatically handles complex, robust references and section indexing, creates flawless mathematical equations, ensures absolute stylesheet consistency across journals and teams, runs offline natively, and stores source in plaintext suitable for version control systems.",
    category: "basics"
  },
  {
    id: 35,
    question: "How does MiKTeX automatically handle package dependencies?",
    answer: "MiKTeX is equipped with an automatic package manager that checks for missing libraries/packages during compilation and downloads them on-the-fly from official CTAN mirrors, reducing configuration overhead.",
    category: "packages"
  }
];
