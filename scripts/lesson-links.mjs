// Parse the same MDX and math syntax as Astro, using its installed parser
// dependencies. A regex would miss reference links, nested URLs and JSX links.
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { createProcessor } from '@mdx-js/mdx';
import remarkMath from 'remark-math';
import remarkGfm from 'remark-gfm';

const parser = createProcessor({ remarkPlugins: [remarkMath, remarkGfm] });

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
