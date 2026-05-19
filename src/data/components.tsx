import { DocComponent } from '../types/docs';
import { Button } from '../components/ui/Button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Input } from '../components/ui/Input';

export const componentsData: DocComponent[] = [
  {
    id: 'button',
    name: 'Button',
    description: 'A versatile button component with multiple variants and sizes.',
    usage: 'import { Button } from "@/components/ui/Button";\n\n<Button variant="primary">Click me</Button>',
    example: (
      <div className="flex flex-wrap gap-4 items-center">
        <Button variant="primary">Primary</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="ghost">Ghost</Button>
        <Button size="sm">Small</Button>
        <Button size="lg">Large</Button>
      </div>
    ),
    props: [
      { name: 'variant', type: "'primary' | 'secondary' | 'outline' | 'ghost'", description: 'The visual style of the button.', default: "'primary'" },
      { name: 'size', type: "'sm' | 'md' | 'lg'", description: 'The size of the button.', default: "'md'" },
      { name: 'className', type: 'string', description: 'Additional CSS classes.' },
    ],
  },
  {
    id: 'card',
    name: 'Card',
    description: 'A container for content with header, body, and footer sections.',
    usage: 'import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/Card";\n\n<Card>\n  <CardHeader>\n    <CardTitle>Title</CardTitle>\n    <CardDescription>Description</CardDescription>\n  </CardHeader>\n  <CardContent>Body</CardContent>\n</Card>',
    example: (
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle>Project X</CardTitle>
          <CardDescription>A next-generation component library.</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            This card is built with accessibility and modularity in mind. It uses modern Tailwind CSS utilities.
          </p>
        </CardContent>
        <CardFooter className="justify-end">
          <Button size="sm" variant="outline">Cancel</Button>
          <Button size="sm" className="ml-2">Deploy</Button>
        </CardFooter>
      </Card>
    ),
    props: [
      { name: 'className', type: 'string', description: 'Additional CSS classes.' },
      { name: 'children', type: 'ReactNode', description: 'The content of the component.' },
    ],
  },
  {
    id: 'badge',
    name: 'Badge',
    description: 'A small tag-like component used for status or categorization.',
    usage: 'import { Badge } from "@/components/ui/Badge";\n\n<Badge variant="success">New</Badge>',
    example: (
      <div className="flex flex-wrap gap-4">
        <Badge>Default</Badge>
        <Badge variant="secondary">Secondary</Badge>
        <Badge variant="outline">Outline</Badge>
        <Badge variant="success">Success</Badge>
      </div>
    ),
    props: [
      { name: 'variant', type: "'default' | 'secondary' | 'outline' | 'success'", description: 'The visual style of the badge.', default: "'default'" },
      { name: 'className', type: 'string', description: 'Additional CSS classes.' },
    ],
  },
  {
    id: 'input',
    name: 'Input',
    description: 'A standard text input field for user entry.',
    usage: 'import { Input } from "@/components/ui/Input";\n\n<Input placeholder="Enter your email" />',
    example: (
      <div className="w-full max-w-sm space-y-4">
        <Input type="email" placeholder="Email" />
        <Input type="password" placeholder="Password" />
        <Input placeholder="Disabled input" disabled />
      </div>
    ),
    props: [
      { name: 'type', type: 'string', description: 'The type of input (e.g., text, email, password).', default: "'text'" },
      { name: 'placeholder', type: 'string', description: 'The placeholder text.' },
      { name: 'className', type: 'string', description: 'Additional CSS classes.' },
    ],
  },
];
