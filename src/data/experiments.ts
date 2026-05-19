import { Experiment } from '../types';

export const EXPERIMENTS_DATA: Experiment[] = [
  {
    id: "expt-01",
    number: 1,
    title: "Project Title Page",
    aim: "Develop a LaTeX script to create a simple, elegant title page for a VTU project report. Use suitable logos, centering, line spacing, and color text formatting.",
    packages: ["graphicx", "xcolor", "geometry"],
    outputType: "report",
    description: "Sets up an A4 layout, centering text blocks, utilizing custom color values (blue, red), inserting VTU and GITW college emblems, and establishing line breaks to position the project title, candidate details, and supervisor guidance indicators.",
    code: `% Document Title Page Setup - VTU Model
\\documentclass[12pt,a4paper,titlepage]{article}
\\usepackage{graphicx} % To insert images and emblems
\\usepackage{xcolor}   % To apply colored font layouts
\\usepackage[left=3.2cm,right=2.54cm,top=1.5cm,bottom=0.5cm]{geometry} % Core margins

\\begin{document}
\\begin{titlepage}
\\centering
\\Large
Project Report on
\\\\[0.5cm]
\\Huge
\\textbf{\\textcolor{blue}{“Application of Latex in Report Writing”}}
\\Large
\\\\[0.5cm]Submitted To
\\\\[0.5cm]
% Replace 'logo_vtu' with your VTU logo file name or a mock image
\\includegraphics[scale=0.2]{logo_vtu}
\\\\
\\textbf{Visvesvaraya Technological University}
\\\\Jnana Sangama, Belagavi – 590018
\\\\[0.5cm]Submitted in partial fulfilment of the requirement for the award of degree of
\\\\[0.3cm]\\textbf{BACHELOR OF ENGINEERING}
\\\\In
\\\\Computer Science and Engineering 
\\\\[0.5cm]Submitted By
\\\\
\\textbf{\\textcolor{red}{[STUDENT_NAME]}}
\\\\([STUDENT_USN])
\\\\[0.5cm]Under the Guidance of
\\\\\\textbf{\\textcolor{blue}{Dr. NAVEED}}
\\\\Assistant Professor
\\\\Department of Computer Science \\& Engineering
\\\\[0.5cm]
% Replace 'logo_gitw' with your college logo file name or general placeholder
\\includegraphics[scale=0.12]{logo_gitw} 
\\\\
\\textbf{Ghousia Institute of Technology for Women}
\\\\DRC Post, Dairy Circle, Hosur Road, Bengaluru - 560029
\\\\\\textbf{November-2024}
\\end{titlepage}
\\end{document}`
  },
  {
    id: "expt-02",
    number: 2,
    title: "Official Project Certificate",
    aim: "Develop a LaTeX script to create a Project Certificate page layout. Use suitable commands to leave blank horizontal fields for candidate entries, names, signature blocks, and examiner rows.",
    packages: ["graphicx", "xcolor", "ragged2e"],
    outputType: "certificate",
    description: "Builds a standard certificate template. Integrates HOD, Principal, and Guide signature slots, aligning signature sections side-by-side using the LaTeX tabular column engine. Configures unnumbered Roman pagination.",
    code: `% Project Certificate Layout Template
\\documentclass[12pt,a4paper]{article}
\\usepackage{graphicx}
\\usepackage{xcolor}
\\usepackage{ragged2e} % To support justified text block flow
\\usepackage[left=3cm,right=2.54cm,top=2.54cm,bottom=2.54cm]{geometry}

\\begin{document}
\\centering
\\Large
\\textbf{Ghousia Institute of Technology for Women}
\\large
\\\\Affiliated to Visvesvaraya Technological University, Belagavi
\\\\Approved by AICTE, New Delhi, Recognised by Government of Karnataka.
\\\\[0.3cm]
\\Large
\\textbf{Department of Computer Science \\& Engineering}
\\\\[0.5cm]
\\includegraphics[scale=0.1]{logo_gitw}
\\\\
\\Huge
\\textbf{\\textcolor{blue}{CERTIFICATE}}
\\\\
\\justify
\\large
Certified that the project work entitled \\textbf{“Title of the Project”}, is a bonafide work carried out by \\textbf{[STUDENT_NAME] ([STUDENT_USN])} in partial fulfillment for the award of \\textbf{BACHELOR OF ENGINEERING in Computer Science \\& Engineering} of the Visvesvaraya Technological University, Belagavi during the academic year 2024-25. It is certified that all corrections/suggestions indicated for internal assessment have been incorporated in the report.
\\\\[2.0cm]

\\begin{tabular}{p{5cm}p{5cm}p{5cm}}
\\centering \\textbf{Guide Name} & \\centering \\textbf{HOD Name} & \\centering \\textbf{Principal Name} \\\\
\\centering \\textit{Signature of Guide} & \\centering \\textit{Signature of HOD} & \\centering \\textit{Signature of Principal}
\\end{tabular}
\\\\[1.0cm]

\\centering\\textbf{External Viva Examiners}
\\\\[0.5cm]
\\begin{tabular}{p{8cm}p{8cm}}
\\centering \\textbf{Name of Examiners} & \\centering \\textbf{Signature with Date} \\\\
\\\\
\\centering {1......................................} & \\centering {......................................} \\\\
\\\\
\\centering {2......................................} & \\centering {......................................}
\\end{tabular}

\\renewcommand{\\thepage}{\\roman{page}} % Change margin count metadata to Roman numerals (i, ii)
\\end{document}`
  },
  {
    id: "expt-03",
    number: 3,
    title: "Abstract & Acknowledgement",
    aim: "Develop a LaTeX script to create a structured document displaying a styled Abstract and formal Acknowledgement page, configuring 1.5 line spacing.",
    packages: ["graphicx", "ragged2e", "setspace"],
    outputType: "text",
    description: "Applies the 'setspace' package options to increase readability with 1.5 spacing. Sets up an unnumbered chapter section layout to print discrete multi-paragraph summaries and college credentials, culminating in a signature layout.",
    code: `% Abstract and Acknowledgement Pages
\\documentclass[12pt,a4paper]{report}
\\usepackage[utf8]{inputenc}
\\usepackage{graphicx}
\\usepackage{ragged2e}
\\usepackage{setspace} % Package supporting custom line spacings
\\usepackage[left=3.2cm,right=2.54cm,top=2.54cm,bottom=2.54cm]{geometry}

\\renewcommand{\\thepage}{\\roman{page}} % Preamble sets Roman pagination numbering

\\begin{document}
\\centering
\\Huge
\\textbf{ABSTRACT}
\\\\[1cm]
\\justify
\\large
\\onehalfspacing % Activates 1.5 lines ratio globally
Ghousia Institute of Technology for Women (GITW), located near Dairy Circle, Hosur Road, Bangalore, is surrounded by critical facilities and educational areas. It serves as a heartbeat of academics, innovation, and college collaboration. The campus environment facilitates community action, technological excellence, and progressive research, shaping dynamic female leaders of tomorrow.
\\\\The campus acts as a platform for expression and technical exploration. Empowered by modern laboratory settings, students showcase outstanding talent, creativity, and communication, fostering technical competency and high industrial compatibility.

\\clearpage % Push directly to a clean subsequent segment
\\centering
\\Huge
\\textbf{ACKNOWLEDGEMENT}
\\\\[1cm]
\\justify
\\large
It is a distinct pleasure to acknowledge our project research guide \\textbf{Dr. NAVEED}, Assistant Professor, Department of Computer Science \\& Engineering, with profound gratitude for moral guidance throughout compiling this paper. We sincerely thank the Department HOD and Principal for consistent resources and motivation. Finally, we express warm gratitude towards our parents and cohort colleagues for their key support in making this research successful.
\\\\[3.0cm]
\\RaggedLeft
\\textbf{[STUDENT_NAME]}
\\\\([STUDENT_USN])
\\end{document}`
  },
  {
    id: "expt-04",
    number: 4,
    title: "Sections, Subsections & TOC",
    aim: "Develop a LaTeX script to create a multi-level document with automated Table of Contents generation, custom running page headers, footers with line borders, and sections describing facilities.",
    packages: ["fancyhdr", "hyperref", "enumitem", "setspace"],
    outputType: "table",
    description: "Integrates the 'fancyhdr' package, clear footer rules, custom line separators, un-numbered mathematical components, hyperlinked chapter indexes, and custom list tags for VTU engineering streams.",
    code: `% Sections, Chapters, and Table Of Contents setup
\\documentclass[12pt,a4paper]{report}
\\usepackage[utf8]{inputenc}
\\usepackage[left=3.2cm,right=2.54cm,top=2.54cm,bottom=2.54cm]{geometry}
\\usepackage{setspace}
\\usepackage{ragged2e}
\\usepackage{enumitem} % Supports flexible customized list elements
\\usepackage{fancyhdr}  % Support for header / footer rules
\\usepackage{hyperref}  % Auto-generates clickable indexes
\\hypersetup{colorlinks=true, linkcolor=blue}

\\pagestyle{fancy}
\\fancyhf{} % Clear preset headers/footers
\\fancyhead[C]{Course Manual: Technical Writing using LaTeX}
\\fancyfoot[L]{Ghousia Institute of Technology for Women}
\\fancyfoot[R]{\\thepage}
\\renewcommand{\\footrulewidth}{0.4pt} % Draws rule line above the footer array

\\renewcommand\\thesection{\\thechapter.\\arabic{section}}
\\renewcommand\\thesubsection{\\thesection.\\arabic{subsection}}

\\begin{document}
\\Large
\\tableofcontents % Generates automated Table of Contents
\\clearpage

\\setcounter{chapter}{1} % Manually configure the active chapter tracker
\\Large
\\textbf{Chapter-01} \\hspace{3cm} \\textbf{ABOUT GITW}
\\\\[1cm]
\\onehalfspacing
\\large
\\justify
Ghousia Institute of Technology for Women (GITW) was established in 2023. Affiliated with Visvesvaraya Technological University (VTU) and approved by AICTE, New Delhi, it ranks highly in women's minority engineering education. It offers state-of-the-art facilities across streams:

\\begin{enumerate}[label=\\roman*)]
  \\item Computer Science and Engineering (CSE)
  \\item Information Science and Engineering (ISE)
  \\item Electronics and Communication Engineering (ECE)
\\end{enumerate}

\\section{Women Empowerment}
\\subsection{Our Vision}
To shape young women into highly accomplished engineering minds with advanced computer capabilities, technical ethics, and commitment to global society.
\\subsection{Our Mission}
To excel in technology instruction by hosting premium laboratory centers, facilitating industry expert circles, and fostering female research credentials.

\\section{Facilities Available}
\\subsection{Campus Life}
The energetic campus coordinates academic activities, hackathons, and research circles, maintaining an inclusive, secure environment.
\\subsection{Library and Information Center}
A sprawling center storing outstanding volumes of textbook resources, digital journals, academic papers, and private research cells.
\\end{document}`
  },
  {
    id: "expt-05",
    number: 5,
    title: "Graphics & Subfigures",
    aim: "Develop a LaTeX script to render graphics. Embed a single standard image, and use the subfigure environment to place three illustrations side-by-side with localized sub-captions.",
    packages: ["graphicx", "subcaption", "amsmath"],
    outputType: "figures",
    description: "Applies 'subcaption' column definitions (0.3\\textwidth) side-by-side with horizontal padding spacing (using \\hfill). Implements figure listing with \\listoffigures.",
    code: `% Embedding standard figures and side-by-side subfigures
\\documentclass[12pt,a4paper]{report}
\\usepackage{graphicx}
\\usepackage{amsmath}
\\usepackage{caption}
\\usepackage{subcaption} % Essential for side-by-side subfigures layout
\\usepackage[left=3.2cm,right=2.54cm,top=2.54cm,bottom=2.54cm]{geometry}

\\numberwithin{figure}{chapter} % Link numbering with the active chapter sequence

\\begin{document}
\\Large
\\listoffigures % Compiles absolute automated index of figures
\\clearpage

\\setcounter{chapter}{2}
\\Large
\\textbf{Chapter-02} \\hspace{3cm} \\textbf{GRAPHICS INTEGRATION}
\\\\[1cm]
\\large
\\justify

\\section{College Infrastructure}
The modern state-of-the-art campus buildings are shown below.
\\begin{figure}[h]
  \\centering
  % Replace 'campus_view' with your real image file name
  \\includegraphics[scale=0.25]{campus_view}
  \\caption{Panoramic View of GITW Campus}
\\end{figure}

\\section{Modern Engineering Laboratories}
The Department houses advanced practical laboratories, supporting CSE/ISE courses.
\\begin{figure}[h]
  \\centering
  \\begin{subfigure}{0.3\\textwidth}
    \\centering
    \\includegraphics[width=\\textwidth]{lab_desk1}
    \\caption{Logic Design Lab Desk}
  \\end{subfigure}
  \\hfill
  \\begin{subfigure}{0.3\\textwidth}
    \\centering
    \\includegraphics[width=\\textwidth]{lab_desk2}
    \\caption{Database Server Cluster}
  \\end{subfigure}
  \\hfill
  \\begin{subfigure}{0.3\\textwidth}
    \\centering
    \\includegraphics[width=\\textwidth]{lab_desk3}
    \\caption{IoT Innovation Station}
  \\end{subfigure}
  \\caption{Advanced Practical Laboratory Centers for Engineering}
\\end{figure}
\\end{document}`
  },
  {
    id: "expt-06",
    number: 6,
    title: "Double-Column Layouts",
    aim: "Develop a LaTeX script to format documents in standard scientific two-column layout. Place text sectionings, breaking markers, and column figures.",
    packages: ["geometry", "setspace", "caption"],
    outputType: "figures",
    description: "Establishes standard column division settings inside the preamble using the 'twocolumn' parameter in article/report class. Manages column widths and paragraph spacing structures.",
    code: `% Advanced Two-Column Academic Document format
\\documentclass[12pt,a4paper,twocolumn]{report}
\\usepackage[margin=1in]{geometry}
\\usepackage{setspace}
\\usepackage{graphicx}
\\usepackage{ragged2e}
\\usepackage{caption}

\\setlength{\\columnsep}{1cm} % Sets strict spacing grid separator between columns
\\setcounter{chapter}{2}

\\begin{document}
\\Large
\\twocolumn[{
  \\centering
  \\textbf{Chapter-02} \\hspace{3cm} \\textbf{CAMPUS ARCHITECTURE REVIEW}
  \\\\[1.0cm]
}] % Multi-column header banner override

\\onehalfspacing
\\large
\\justify

\\section{Engineering Blocks}
The primary academic hub hosts premium learning spaces, multi-purpose computer nodes, and customized female rest lounges ensuring a productive setting.
\\begin{figure}[h]
  \\centering
  \\includegraphics[scale=0.18]{campus_building}
  \\caption{GITW Engineering Main Wing Academic Hub}
\\end{figure}

The physical structures align seamlessly with modern scientific standards, hosting large lecture tables and smart projectors.

\\section{Physics Laboratory Blocks}
Physics forms the foundation of all early engineering disciplines. Study of physics prepares students with analytical and experimental skills essential for structural solutions.
\\\\The practical centers feature optical spectrometers, laser kits, and magnetic wave scanners to provide practical depth.
\\end{document}`
  },
  {
    id: "expt-07",
    number: 7,
    title: "Formatted Data Tables",
    aim: "Develop a LaTeX script to produce beautifully structured data tables. Apply row height expansions, specific cell centering, double columns, and merged multicolumn headers.",
    packages: ["array", "caption"],
    outputType: "table",
    description: "Builds a standard evaluation spreadsheet for lab grades. Uses \\multicolumn to merge three subject columns, draws horizontal borders with \\hline, and applies selective vertical dividers.",
    code: `% Data Entry Grid and Custom Row alignments
\\documentclass{article}
\\usepackage[utf8]{inputenc}
\\usepackage[left=3.2cm,right=2.54cm,top=2.54cm,bottom=2.54cm]{geometry}
\\usepackage{array}   % Necessary for advanced cell row alignments
\\usepackage{caption} % Enables caption adjustments
\\captionsetup{labelformat=empty} % Suppresses default automatic 'Table' labels

\\begin{document}
\\Large
\\textbf{Chapter-03} \\hspace{1cm} \\textbf{ACADEMIC PERFORMANCE TABLES}
\\\\[0.5cm]

\\begin{table}[h!]
\\centering
\\large
\\caption{\\textbf{\\Large Table 3.1: Academic Grades Spreadsheet}}
\\\\[0.3cm]
\\renewcommand{\\arraystretch}{1.8} % Extends row heights for visual breathing space
\\setlength{\\tabcolsep}{12pt}      % Distributes horizontal column cell paddings

\\begin{tabular}{|c|c|c|c|c|c|}
  \\hline
  \\textbf{S.No} & \\textbf{USN} & \\textbf{Student Name} & \\multicolumn{3}{c|}{\\textbf{Marks Obtained}} \\\\
  \\cline{4-6}
  & & & \\textbf{Lab Quiz} & \\textbf{Execution} & \\textbf{Record} \\\\
  \\hline
  1 & 1WT23CS000 & [STUDENT_NAME] & 89 & 60 & 90 \\\\
  \\hline
  2 & 1WT23CS001 & Ananya Sharma & 78 & 45 & 98 \\\\
  \\hline
  3 & 1WT23CS002 & Fatima Rahman & 67 & 55 & 59 \\\\
  \\hline
\\end{tabular}
\\end{table}
\\end{document}`
  },
  {
    id: "expt-08",
    number: 8,
    title: "BibTeX Citations & Bibliography",
    aim: "Develop a LaTeX script to implement citations and automated bibliography tracking. Use an external reference database file and configure an unsorted citation order.",
    packages: ["hyperref", "xcolor"],
    outputType: "theorem",
    description: "Sets up in-text numeric citations via \\cite. Interacts with a custom references.bib database file of research articles, compiling references at the document footer under 'References'.",
    code: `% Reference Database compilation and citation triggers
\\documentclass[12pt,a4paper]{report}
\\usepackage[utf8]{inputenc}
\\usepackage[left=3.2cm,right=2.54cm,top=2.54cm,bottom=2.54cm]{geometry}
\\usepackage{hyperref}
\\usepackage{xcolor}
\\hypersetup{colorlinks=true, citecolor=blue} % Forces citaion index to highlight blue

\\begin{document}
\\setcounter{chapter}{3}
\\Large
\\textbf{Chapter-04} \\hspace{1cm} \\textbf{BIBLIOGRAPHY \\& REFS}
\\\\[1cm]
\\Large

\\section{Introduction to Composite Materials}
Modern computer and aerospace research depends on high-strength components. Combining matrix alloys with hard ceramic powders provides superior properties \\cite{reference1}.
\\\\Research on engineering education emphasizes empowering women through advanced hands-on technical environments \\cite{reference2}. This aligns with VTU academic schemes designed to foster practical expertise \\cite{reference3}.
\\\\Numerous studies analyze structural composites under extreme mechanical loading situations \\cite{reference4, reference5, reference6}.

% Changes standard section label 'Bibliography' to 'REFERENCES'
\\renewcommand{\\bibname}{REFERENCES}
\\bibliographystyle{unsrt} % Orders citations sequence-wise as cited
% Note: bibliography targets local database 'references.bib'
\\bibliography{references} 
\\end{document}

% --- INSTRUCTIONS FOR BIBLIOGRAPHY FILE 'references.bib' ---
% Save subsequent blocks in a text file named 'references.bib' in the same folder:
% @book{reference1,
%   author    = {Dr. Naveed},
%   title     = {LaTeX: A Document Preparation System},
%   year      = {1994},
%   publisher = {Addison-Wesley}
% }
% @article{reference2,
%   author    = {Miss. 1WT23CS000},
%   title     = {Empowering Women in Engineering Education},
%   journal   = {International Journal of Education},
%   year      = {2023},
%   volume    = {45},
%   pages     = {123-130}
% }
% @misc{reference3,
%   author    = {Miss. 1WT23IS000},
%   title     = {Introduction to BibTeX},
%   year      = {2025},
%   url       = {https://example.com/bibtex-guide}
% }`
  },
  {
    id: "expt-09",
    number: 9,
    title: "Mathematical Equations",
    aim: "Develop a LaTeX script to represent advanced mathematics. Compile centered algebraic formulas with numbering and typeset aligned derivations.",
    packages: ["amsmath", "amssymb"],
    outputType: "math",
    description: "Demonstrates displaying the quadratic formula, structural simplification steps, and detailed index equations utilizing Greek characters and specialized operator settings.",
    code: `% Advanced inline and display-mode mathematics typesetting
\\documentclass[12pt,a4paper]{article}
\\usepackage[utf8]{inputenc}
\\usepackage{amsmath}  % Premium package supporting math arrays and formulas
\\usepackage{amssymb}  % Supports extra symbols
\\usepackage[left=3.2cm,right=2.54cm,top=2.54cm,bottom=2.54cm]{geometry}

\\newcounter{chapter}
\\setcounter{chapter}{5}
\\numberwithin{equation}{chapter} % Append chapter count indicators onto equation tags

\\begin{document}
\\Large
\\textbf{Chapter-05} \\hspace{1cm} \\textbf{MATHEMATICAL EQUATIONS}
\\\\[1cm]

\\section*{Solving a Quadratic Equation}
The general quadratic equation of the form $ax^2 + bx + c = 0$ is solved using the quadratic formula:
\\begin{equation}
  x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}
\\end{equation}

Substituting the coefficients $a = 1$, $b = 2$, and $c = -8$:
\\begin{equation}
  x = \\frac{-2 \\pm \\sqrt{2^2 - 4(1)(-8)}}{2 \\cdot 1}
\\end{equation}

Simplifying further delivers:
\\begin{equation}
  x = \\frac{-2 \\pm \\sqrt{4 + 32}}{2} = -1 \\pm 3
\\end{equation}

\\section*{Algebraic Derivation Over Groups}
In group representation theory, we align expressions using the Align block:
\\begin{align}
  \\varphi_\\sigma^\\lambda A_t &= \\sum_{\\pi \\in C_t} \\operatorname{sgn}(\\pi) \\varphi_\\sigma^\\lambda \\varphi_\\pi^\\lambda \\\\
  &= \\sum_{\\tau \\in C_{\\sigma t}} \\operatorname{sgn}(\\sigma^{-1} \\tau \\sigma) \\varphi_\\sigma^\\lambda \\varphi_{\\sigma^{-1} \\tau \\sigma}^\\lambda \\\\
  &= A_{\\sigma t} \\varphi_\\sigma^\\lambda
\\end{align}
\\end{document}`
  },
  {
    id: "expt-10",
    number: 10,
    title: "Theorems, Lemmas & Definitions",
    aim: "Develop a LaTeX script to present mathematical theorems, lemmas, corollaries, and definition blocks using numbered environments.",
    packages: ["amsthm"],
    outputType: "theorem",
    description: "Defines nested layout models utilizing \\newtheorem. Shows how to control text styling automatically so definitions remain normal roman while theorems utilize elegant cursive italic tags.",
    code: `% Structured Academic Theorems, Lemmas, and Corollaries
\\documentclass[12pt,a4paper]{article}
\\usepackage{amsthm} % Key supporting package for academic theorem blocks
\\usepackage[left=3.2cm,right=2.54cm,top=2.54cm,bottom=2.54cm]{geometry}

\\newcounter{chapter}
\\setcounter{chapter}{6}

% Set customized counter rules linked back to chapter values
\\newtheorem{theorem}{Theorem}[chapter]
\\newtheorem{lemma}[theorem]{Lemma}
\\newtheorem{corollary}[theorem]{Corollary}

\\theoremstyle{definition} % Sets definition text details to non-italic Roman
\\newtheorem{definition}[theorem]{Definition}

\\begin{document}
\\Large
\\textbf{Chapter-06} \\hspace{1cm} \\textbf{MATHEMATICAL STATEMENTS}
\\\\[1cm]

\\section{Direct Logic Form}
\\begin{theorem}
  If $a$ and $b$ represent odd integers, then their horizontal product $a \\cdot b$ must also yield an odd integer.
\\end{theorem}

\\section{Limits of Injective Functions}
\\begin{definition}
  A function $f \\colon X \\to Y$ is injective (or one-to-one) if for all elements $x_1, x_2 \\in X$, $f(x_1) = f(x_2)$ implies $x_1 = x_2$.
\\end{definition}

\\section{Relational Subsets}
\\begin{lemma}
  Let $A$, $B$, and $C$ be classic mathematical sets. If $A \\subseteq B$ and $B \\subseteq C$, then $A \\subseteq C$.
\\end{lemma}

\\begin{corollary}
  If $A \\subseteq B$ and $A = B$, then $B \\subseteq A$.
\\end{corollary}
\\end{document}`
  },
  {
    id: "expt-11",
    number: 11,
    title: "Tree Structures with TikZ",
    aim: "Develop a LaTeX script to construct a hierarchical tree structure with nodes, branches, and custom arrow connectors using the TikZ trees package.",
    packages: ["tikz"],
    outputType: "tree",
    description: "Introduces TikZ drawing commands. Defines node spacing offsets (sibling distance), configures directional edges (draw, -latex), and recursively spawns child leaves from root elements.",
    code: `% Vector Layout Hierarchical Tree Diagram
\\documentclass[12pt,a4paper]{article}
\\usepackage[left=3.2cm,right=2.54cm,top=2.54cm,bottom=2.54cm]{geometry}
\\usepackage{tikz}
\\usetikzlibrary{trees} % Crucial sub-library to handle tree graphics

\\begin{document}
\\centering
\\Large
\\textbf{Chapter-07} \\hspace{1cm} \\textbf{TIKZ VECTOR TREES}
\\\\[1cm]

\\section*{Organizational Tree Structure}

\\begin{tikzpicture}[
  level 1/.style={sibling distance=5cm},      % Configures sibling horizontal separation
  level 2/.style={sibling distance=2.5cm},    % Configures children horizontal separation
  edge from parent/.style={draw, -latex, blue}, % Customizes colored arrow styles
  every node/.style={draw, circle, minimum size=1cm, fill=teal!10} % Styles nodes as circles
]

  % Core diagram tree plotting values
  \\node {Root A}
    child { node {Node B}
      child { node {Leaf D} }
      child { node {Leaf E} }
    }
    child { node {Node C}
      child { node {Leaf F} }
      child { node {Leaf G} }
    };

\\end{tikzpicture}
\\\\[1.5cm]
\\large
\\textbf{Figure 7.1: Programmatic Binary Tree drawing via TikZ}
\\end{document}`
  },
  {
    id: "expt-12",
    number: 12,
    title: "Algorithm Library Pseudocode",
    aim: "Develop a LaTeX script to typeset standard programming algorithms using float containers and automated line trackers from the algorithmic packages.",
    packages: ["algorithm", "algorithmic"],
    outputType: "algorithm",
    description: "Builds a standard sorting/evaluation algorithm. Uses state checks (IF/ELSE), input variables (Require), outputs (Ensure), and return blocks.",
    code: `% Programming Pseudocode typesetting layout
\\documentclass[12pt,a4paper]{article}
\\usepackage[left=3.2cm,right=2.54cm,top=2.54cm,bottom=2.54cm]{geometry}
\\usepackage{algorithm}   % Floating block container
\\usepackage{algorithmic} % Step by step text markup formatting logic

\\begin{document}
\\Large
\\textbf{Chapter-08} \\hspace{1cm} \\textbf{ALGORITHM COMPACT DESIGNS}
\\\\[1cm]

\\section*{Solving the Maximum of Two Entities}

\\begin{algorithm}
\\caption{To extract the maximum value between variable $a$ and $b$}
\\begin{algorithmic}[1] % '1' enables numbering increments for every line of code
  \\REQUIRE Two numbers, $a$ and $b$
  \\ENSURE Maximum number value
  
  \\IF{$a > b$}
    \\RETURN $a$
  \\ELSE
    \\RETURN $b$
  \\ENDIF
\\end{algorithmic}
\\end{algorithm}
\\end{document}`
  },
  {
    id: "expt-13",
    number: 13,
    title: "Interactive Scientific Report",
    aim: "Assemble a comprehensive multi-author scientific research layout incorporating full abstract blocks, tabular summaries, microhardness diagrams, and complex bibliographies.",
    packages: ["graphicx", "ragged2e", "setspace", "array", "caption"],
    outputType: "report",
    description: "Completes the manual curriculum by compiling a comprehensive paper titled 'Development and Characterization of Heat Treatable Hybrid Metal Matrix Composites'. Supports references and layout components.",
    code: `% Comprehensive Scientific Research Paper Submission
\\documentclass[12pt,a4paper]{article}
\\usepackage[left=3cm,right=2.5cm,top=2.5cm,bottom=2.5cm]{geometry}
\\usepackage{graphicx}
\\usepackage{ragged2e}
\\usepackage{setspace}
\\usepackage{array}
\\usepackage{caption}

\\begin{document}
\\title{\\textbf{Development and Characterization of Heat Treatable Hybrid Metal Matrix Composites}}
\\author{\\textbf{Dr. Naveed} \\\\ Department of Mechanical Engineering \\\\ Ghousia Institute of Technology for Women, Bengaluru}
\\date{November-2024}
\\maketitle

\\begin{abstract}
In recent years, an increasing demand for strengthening mechanical parameters of aluminum matrices has led to hybrid composites. We synthesize aluminum composites in induction setups, dispersing graphite and silicon carbide particles under vortex metallurgy processes to analyze heat-treatment microhardnesses.
\\end{abstract}

\\section{Introduction}
Al6061 alloy composites are attractive structural elements in modern airplane or automobile skeletons. Combining graphite limits material wear, and adding silicon carbide particulates yields outstanding structural hardness.

\\section{Experimental Evaluation}
Vickers microhardness tests verify structural matrices under solutions processed with water/ice quenching.
\\\\[0.5cm]

\\begin{table}[h]
\\centering
\\caption{Table 2.1: Microhardness Tester System Specifications}
\\renewcommand{\\arraystretch}{1.5}
\\begin{tabular}{|l|l|}
\\hline
\\textbf{Specification Type} & \\textbf{System Model Detail} \\\\
\\hline
Make \\& Model & Shimadzu, Japan \\\\
\\hline
Primary Test Indenter & Vickers Pyramid diamond \\\\
\\hline
Loading range loads & 100 grams - 1 kilogram \\\\
\\hline
\\end{tabular}
\\end{table}

\\section{Primary Conclusion}
Water and ice quenching processes combined with solution treatments for 6-hour intervals yields optimized hardness profiles across composite structures.
\\end{document}`
  }
];
