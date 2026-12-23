#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

const rawName = process.argv[2];
const category = process.argv[3] || 'Components'; // Optional 2nd arg for Storybook sidebar title

if (!rawName) {
  console.error('❌ Please provide a component name. Example: npm run gen:component Button');
  process.exit(1);
}

// Convert input to PascalCase (e.g., "nav-bar" -> "NavBar") and kebab-case ("nav-bar")
const componentName = rawName
  .replace(/[-_\s]+(.)?/g, (_, c) => (c ? c.toUpperCase() : ''))
  .replace(/^(.)/, (c) => c.toUpperCase());

const kebabName = componentName
  .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
  .toLowerCase();

// Adjust this base path if your components live elsewhere (e.g., 'src/ui')
const componentDir = path.resolve(process.cwd(), 'src/components', componentName);

if (fs.existsSync(componentDir)) {
  console.error(`❌ Component "${componentName}" already exists at ${componentDir}`);
  process.exit(1);
}

fs.mkdirSync(componentDir, { recursive: true });

// 1. Component (.tsx)
const componentTemplate = `import React from 'react';
import './${componentName}.css';

export interface ${componentName}Props {
  children?: React.ReactNode;
  className?: string;
}

export const ${componentName}: React.FC<${componentName}Props> = ({
  children,
  className = '',
}) => {
  return (
    <div className={\`bmd-${kebabName} \${className}\`.trim()}>
      {children}
    </div>
  );
};
`;

// 2. Stylesheet (.css)
const cssTemplate = `.bmd-${kebabName} {
  /* Component styles */
}
`;

// 3. Storybook 10 CSF Next Story (.stories.tsx)
const storyTemplate = `import preview from '../../../.storybook/preview';
import { ${componentName} } from './${componentName}';

const meta = preview.meta({
  title: '${category}/${componentName}',
  component: ${componentName},
  tags: ['autodocs'],
  argTypes: {
    children: { control: 'text' },
  },
});

export const Default = meta.story({
  args: {
    children: '${componentName} content',
  },
});
`;

// 4. Folder Barrel File (index.ts)
const indexTemplate = `export * from './${componentName}';
`;

fs.writeFileSync(path.join(componentDir, `${componentName}.tsx`), componentTemplate);
fs.writeFileSync(path.join(componentDir, `${componentName}.css`), cssTemplate);
fs.writeFileSync(path.join(componentDir, `${componentName}.stories.tsx`), storyTemplate);
fs.writeFileSync(path.join(componentDir, 'index.ts'), indexTemplate);

// Optional: Automatically append export to src/index.ts if you use a root barrel file
const rootBarrelPath = path.resolve(process.cwd(), 'src/index.ts');
if (fs.existsSync(rootBarrelPath)) {
  const exportLine = `export * from './components/${componentName}';\n`;
  fs.appendFileSync(rootBarrelPath, exportLine);
  console.log(`📦 Exported ${componentName} in src/index.ts`);
}

console.log(`✅ Created ${componentName} at src/components/${componentName}`);
