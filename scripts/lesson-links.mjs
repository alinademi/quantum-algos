// Parse the same MDX and math syntax as Astro, using its installed parser
// dependencies. A regex would miss reference links, nested URLs and JSX links.
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { createProcessor } from '@mdx-js/mdx';
import remarkMath from 'remark-math';
import remarkGfm from 'remark-gfm';

const parser = createProcessor({ remarkPlugins: [remarkMath, remarkGfm] });

// Math nodes are parsed by the same remark-math plugin as the site. Do not
// match ordinary prose or code. These are TeX commands, not variable names.
// Skip prose in escaped TeX text groups, including nested and escaped braces.
function withoutTextGroups(value) {
  const pieces = [];
  let from = 0;
  for (const match of value.matchAll(/(?<!\\)\\(?:text|textrm|textbf|textit|mathrm|operatorname)\s*\{/g)) {
    if (match.index < from) continue;
    const open = match.index + match[0].length - 1;
    let depth = 1, end = open + 1;
    for (; end < value.length && depth; end++) {
      if (value[end] === '\\') { end++; continue; }
      if (value[end] === '{') depth++;
      else if (value[end] === '}') depth--;
    }
    if (depth !== 0) continue;
    pieces.push(value.slice(from, match.index), ' '.repeat(end - match.index));
    from = end;
  }
  pieces.push(value.slice(from));
  return pieces.join('');
}

export function bareMathCommands(text) {
  const tree = parser.parse(text.replace(/^---\r?\n[\s\S]*?\r?\n---(?:\r?\n|$)/, s => s.replace(/[^\n]/g, '')));
  const issues = [];
  function visit(node) {
    if (node.type === 'math' || node.type === 'inlineMath') {
      const math = withoutTextGroups(node.value);
      for (const m of math.matchAll(/(?<![\\A-Za-z])(?:qquad|quad|frac|dfrac|tfrac|sqrt|mathbb|mathsf|mathbf|mathrm|mathcal|langle|rangle|cdot|otimes|oplus|infty|ldots|cdots|operatorname|(?:begin|end)(?=\s*\{)|overline|dagger|text|theta|phi|preceq)(?![A-Za-z])/g))
        issues.push({ line: node.position.start.line, command: m[0] });
      // Catch the common merged exponent spellings e^{itheta} and e^{iphi}.
      for (const m of math.matchAll(/(?<![\\A-Za-z])i(theta|phi)(?![A-Za-z])/g))
        issues.push({ line: node.position.start.line, command: m[1] });
    }
    for (const child of node.children ?? []) visit(child);
  }
  visit(tree);
  return issues;
}

export function lessonLinks(text) {
  // Remove YAML while preserving line numbers.
  text = text.replace(/^---\r?\n[\s\S]*?\r?\n---(?:\r?\n|$)/, s => s.replace(/[^\n]/g, ''));
  const tree = parser.parse(text);
  const definitions = new Map();
  const visit = (node, fn) => {
    fn(node);
    for (const child of node.children ?? []) visit(child, fn);
  };
  visit(tree, node => {
    if (node.type === 'definition' && !definitions.has(node.identifier)) definitions.set(node.identifier, node.url);
  });
  const links = [];
  const add = (node, link, kind) => links.push({ line: node.position.start.line, link, kind });
  visit(tree, node => {
    if (node.type === 'link') add(node, node.url, 'markdown');
    if (node.type === 'linkReference') add(node, definitions.get(node.identifier) ?? null, 'reference');
    if (node.type === 'mdxJsxFlowElement' || node.type === 'mdxJsxTextElement') {
      // Lab renders its source as an anchor too.
      const name = node.name === 'Lab' ? 'source' : 'href';
      const attr = node.attributes.find(a => a.name === name);
      if (attr) {
        const expression = attr.value?.data?.estree?.body[0]?.expression;
        const link = typeof attr.value === 'string' ? attr.value
          : expression?.type === 'Literal' && typeof expression.value === 'string' ? expression.value
          : null;
        add(node, link, 'jsx');
      }
      // A spread on an anchor or Lab may hide an unchecked link.
      if (['a', 'Lab'].includes(node.name) && node.attributes.some(a => a.type === 'mdxJsxExpressionAttribute'))
        add(node, null, 'jsx');
    }
  });
  return links;
}

const dir = process.argv[2];
if (dir) {
  const links = [];
  for (const file of readdirSync(dir).filter(f => f.endsWith('.mdx')).sort()) {
    const path = join(dir, file);
    try {
      for (const { line, link, kind } of lessonLinks(readFileSync(path, 'utf8')))
        links.push({ where: `${file}:${line}`, file, link, kind });
    } catch (e) {
      throw new Error(`${path}: ${e.message}`);
    }
  }
  console.log(JSON.stringify(links));
}
