import { CheatCommand } from '../types';

export const CHEAT_COMMANDS: CheatCommand[] = [
  // Document Structure
  {
    command: '\\documentclass[12pt,a4paper,titlepage]{article}',
    description: 'Declares an article class with A4 size paper, 12pt font size, and enabled cover page.',
    category: 'document-structure'
  },
  {
    command: '\\documentclass[12pt,a4paper,twocolumn]{report}',
    description: 'Declares a report class in two-column format.',
    category: 'document-structure'
  },
  {
    command: '\\begin{document} ... \\end{document}',
    description: 'The main environment enclosing all displayable content of the LaTeX document.',
    category: 'document-structure'
  },
  {
    command: '\\begin{titlepage} ... \\end{titlepage}',
    description: 'Enclosing environment to create custom title covers with suppressed headers and footers.',
    category: 'document-structure'
  },
  {
    command: '\\tableofcontents',
    description: 'Generates an automated Table of Contents index. Requires double compilation.',
    category: 'document-structure'
  },
  {
    command: '\\setcounter{chapter}{1}',
    description: 'Manually sets the chapter tracker value (useful since some structures ignore chapters by default).',
    category: 'document-structure'
  },
  {
    command: '\\section{Heading Title}',
    description: 'Creates a standard numbered section heading.',
    category: 'document-structure'
  },
  {
    command: '\\subsection{Subheading Title}',
    description: 'Creates a standard level-2 numbered subsection heading.',
    category: 'document-structure'
  },
  {
    command: '\\section*{Unnumbered Heading}',
    description: 'Creates an unnumbered section title, commonly used for Abstract, Acknowledgements, or References.',
    category: 'document-structure'
  },
  {
    command: '\\clearpage',
    description: 'Forces all accumulated floats (figures/tables) to render and jumps directly to a fresh new page.',
    category: 'document-structure'
  },

  // Text Formatting
  {
    command: '\\centering',
    description: 'Centers subsequent paragraphs or elements in the current structural block or environment.',
    category: 'text-formatting'
  },
  {
    command: '\\justify',
    description: 'Justifies the text alignment evenly along both margins (requires Ragged2e package).',
    category: 'text-formatting'
  },
  {
    command: '\\onehalfspacing',
    description: 'Sets line spacing ratio to 1.5 across the document (requires Setspace package).',
    category: 'text-formatting'
  },
  {
    command: '\\textbf{text_to_bold}',
    description: 'Applies robust boldface styling to the text argument.',
    category: 'text-formatting'
  },
  {
    command: '\\textit{text_to_italicize}',
    description: 'Applies clean styling in italic font shape to the text argument.',
    category: 'text-formatting'
  },
  {
    command: '\\textcolor{color_name}{text}',
    description: 'Changes literal text foreground styling color (requires Xcolor package).',
    category: 'text-formatting'
  },
  {
    command: '\\\\ [0.5cm]',
    description: 'Triggers a manual newline break with a customizable vertical gap dimension.',
    category: 'text-formatting'
  },
  {
    command: '\\hspace{3cm}',
    description: 'Injects a horizontal whitespace gap of a specific dimension.',
    category: 'text-formatting'
  },
  {
    command: '\\vspace{1cm}',
    description: 'Injects a vertical spacing offset between text blocks or structural headers.',
    category: 'text-formatting'
  },
  {
    command: '\\noindent',
    description: 'Suppresses paragraph indenting rules specifically for the immediate next line of text.',
    category: 'text-formatting'
  },
  {
    command: '% Comment Text',
    description: 'Excludes any subsequent characters on the line from compilation (single-line comment).',
    category: 'text-formatting'
  },

  // Mathematics
  {
    command: '\\begin{equation} ... \\end{equation}',
    description: 'Displays a centered high-quality math equation with automated serial numbering.',
    category: 'mathematics'
  },
  {
    command: '\\begin{align} ... \\end{align}',
    description: 'Enables alignment of multi-line equations centered around specific markers like \"&=\" (requires Amsmath).',
    category: 'mathematics'
  },
  {
    command: '\\frac{numerator}{denominator}',
    description: 'Typesets standard fractions in display or inline modes.',
    category: 'mathematics'
  },
  {
    command: '\\sqrt{expression}',
    description: 'Wraps the mathematical expressions under a high-quality radical root symbol.',
    category: 'mathematics'
  },
  {
    command: '\\pm',
    description: 'Typesets the standard mathematical plus-minus symbol (±).',
    category: 'mathematics'
  },
  {
    command: '\\sum_{subscript}^{superscript}',
    description: 'Typesets a mathematically aligned summation (∑) symbol with precise index boundaries.',
    category: 'mathematics'
  },
  {
    command: '\\varphi, \\lambda, \\pi, \\sigma, \\in, \\subseteq',
    description: 'Renders Greek symbols: Greek letter phi (φ), lambda (λ), pi (π), sigma (σ), element of (∈), subset/equal (⊆).',
    category: 'mathematics'
  },
  {
    command: '\\operatorname{sgn}',
    description: 'Configures operator tags like sgn (sign function) styled in standard upright typography.',
    category: 'mathematics'
  },
  {
    command: '\\cdot, \\colon, \\to',
    description: 'Renders dot multiplier symbol (·), aligned logic colon (:), and standard directional arrow (→).',
    category: 'mathematics'
  },

  // Graphics & Tables
  {
    command: '\\includegraphics[scale=0.2]{image_name}',
    description: 'Embeds external raster/vector figures scaled proportionally (requires Graphicx package).',
    category: 'graphics-tables'
  },
  {
    command: '\\begin{figure}[h] ... \\end{figure}',
    description: 'Enclosing float container layout to position pictures. [h] requests positioning \"here\" strictly.',
    category: 'graphics-tables'
  },
  {
    command: '\\begin{subfigure}{0.3\\textwidth} ... \\end{subfigure}',
    description: 'Creates nested inline subfigures side by side with customizable fractional column width ratio constraints (requires Subcaption).',
    category: 'graphics-tables'
  },
  {
    command: '\\caption{Caption text description}',
    description: 'Renders an aligned descriptive legend item for tables/figures and registers it within the indexing logs.',
    category: 'graphics-tables'
  },
  {
    command: '\\begin{table}[h!] ... \\end{table}',
    description: 'A float enclosing container structure designed to keep tables nicely structured.',
    category: 'graphics-tables'
  },
  {
    command: '\\begin{tabular}{|c|c|c|} ... \\end{tabular}',
    description: 'Grid builder syntax. Pipes represent vertical borders, \"c\" denotes centered text columns.',
    category: 'graphics-tables'
  },
  {
    command: '\\hline',
    description: 'Draws a rigid horizontal grid border spanning across all active columns inside a tabular environment.',
    category: 'graphics-tables'
  },
  {
    command: '\\cline{row_start-row_end}',
    description: 'Draws a custom horizontal divider spanning only across specific column numbers inside tables.',
    category: 'graphics-tables'
  },
  {
    command: '\\multicolumn{col_count}{alignment_pipes}{contents}',
    description: 'Splices multiple columns together (merge) and lets you customize alignment specs inside a single horizontal cell.',
    category: 'graphics-tables'
  },

  // Key Packages
  {
    command: '\\usepackage{graphicx}',
    description: 'Crucial configuration library needed to embed, size, and orient graphics/images.',
    category: 'packages'
  },
  {
    command: '\\usepackage{xcolor}',
    description: 'Standard colormix suite enabling font/background foreground adjustments using text aliases or hex models.',
    category: 'packages'
  },
  {
    command: '\\usepackage{geometry}',
    description: 'Essential library to comfortably define page dimensions, margin paddings, and header/footer margins.',
    category: 'packages'
  },
  {
    command: '\\usepackage{fancyhdr}',
    description: 'Standard package enabling custom layout configurations for headers and footers with page-rule partitions.',
    category: 'packages'
  },
  {
    command: '\\usepackage{hyperref}',
    description: 'Enables hyperlinking of citation links, indexes, URLs, and table tables automatically.',
    category: 'packages'
  },
  {
    command: '\\usepackage{tikz}',
    description: 'Extremely powerful library supporting vector drawing syntax directly within source code (trees, flowcharts).',
    category: 'packages'
  },
  {
    command: '\\usepackage{algorithm, algorithmic}',
    description: 'Standard suite supporting floating pseudocode layouts styled in elegant computer logic outlines.',
    category: 'packages'
  },

  // Citations
  {
    command: '\\cite{reference_key}',
    description: 'Embeds standard in-text numeric indices linking back to registered bibliography keys (e.g. [3]).',
    category: 'citations'
  },
  {
    command: '\\bibliography{references.bib}',
    description: 'References external BibTeX file keys where sources are kept using bibliographic descriptors.',
    category: 'citations'
  },
  {
    command: '\\bibliographystyle{unsrt}',
    description: 'Sets bibliographic rendering order. \"unsrt\" sorts references based on visual appearance sequence in text.',
    category: 'citations'
  }
];
