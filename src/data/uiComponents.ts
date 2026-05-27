export interface UIComponentDef {
  id: string
  name: string
  description: string
  props: { name: string; type: string; default?: string; required?: boolean }[]
  usage: string
}

export const UI_COMPONENTS: UIComponentDef[] = [
  {
    id: 'button',
    name: 'Button',
    description: 'Trigger action or event',
    props: [
      { name: 'variant', type: "'default' | 'outline' | 'ghost' | 'secondary' | 'destructive' | 'link'", default: 'default' },
      { name: 'size', type: "'default' | 'sm' | 'lg' | 'icon'", default: 'default' },
      { name: 'disabled', type: 'boolean', default: 'false' },
    ],
    usage: '<Button variant="outline" size="sm">Click</Button>',
  },
  {
    id: 'input',
    name: 'Input',
    description: 'Text input field',
    props: [
      { name: 'type', type: 'string', default: "'text'" },
      { name: 'placeholder', type: 'string' },
      { name: 'disabled', type: 'boolean', default: 'false' },
    ],
    usage: '<Input placeholder="Enter text..." />',
  },
  {
    id: 'textarea',
    name: 'Textarea',
    description: 'Multi-line text input',
    props: [
      { name: 'placeholder', type: 'string' },
      { name: 'rows', type: 'number', default: '3' },
      { name: 'disabled', type: 'boolean', default: 'false' },
    ],
    usage: '<Textarea placeholder="Description..." rows={4} />',
  },
  {
    id: 'card',
    name: 'Card',
    description: 'Container with rounded corners and shadow',
    props: [
      { name: 'variant', type: "'default' | 'interactive'", default: 'default' },
    ],
    usage: '<Card><CardHeader><CardTitle>Title</CardTitle></CardHeader><CardContent>Content</CardContent></Card>',
  },
  {
    id: 'dialog',
    name: 'Dialog',
    description: 'Modal overlay for content',
    props: [
      { name: 'open', type: 'boolean', required: true },
      { name: 'onOpenChange', type: '(open: boolean) => void', required: true },
    ],
    usage: '<Dialog open={open} onOpenChange={setOpen}><DialogContent>...</DialogContent></Dialog>',
  },
  {
    id: 'select',
    name: 'Select',
    description: 'Dropdown selection control',
    props: [
      { name: 'value', type: 'string' },
      { name: 'onValueChange', type: '(value: string) => void' },
      { name: 'placeholder', type: 'string' },
    ],
    usage: '<Select value={val} onValueChange={setVal}><SelectItem value="a">A</SelectItem></Select>',
  },
  {
    id: 'table',
    name: 'Table',
    description: 'Data table with headers and rows',
    props: [
      { name: 'columns', type: 'ColumnDef[]' },
      { name: 'data', type: 'T[]' },
    ],
    usage: '<Table><TableHeader><TableRow><TableHead>Name</TableHead></TableRow></TableHeader><TableBody>...</TableBody></Table>',
  },
  {
    id: 'badge',
    name: 'Badge',
    description: 'Inline label / status indicator',
    props: [
      { name: 'variant', type: "'default' | 'secondary' | 'outline' | 'destructive'", default: 'default' },
    ],
    usage: '<Badge variant="outline">Status</Badge>',
  },
  {
    id: 'tabs',
    name: 'Tabs',
    description: 'Tabbed content switcher',
    props: [
      { name: 'value', type: 'string' },
      { name: 'onValueChange', type: '(v: string) => void' },
    ],
    usage: '<Tabs value={tab} onValueChange={setTab}><TabsList><TabsTrigger value="a">A</TabsTrigger></TabsList><TabsContent value="a">...</TabsContent></Tabs>',
  },
  {
    id: 'sheet',
    name: 'Sheet',
    description: 'Slide-over panel from edge',
    props: [
      { name: 'side', type: "'top' | 'bottom' | 'left' | 'right'", default: "'right'" },
      { name: 'open', type: 'boolean', required: true },
    ],
    usage: '<Sheet open={open} onOpenChange={setOpen}><SheetContent side="right">...</SheetContent></Sheet>',
  },
]

export function getComponentById(id: string): UIComponentDef | undefined {
  return UI_COMPONENTS.find((c) => c.id === id)
}

export function generateComponentSpec(ids: string[]): string {
  const selected = ids.map((id) => getComponentById(id)).filter(Boolean) as UIComponentDef[]
  if (selected.length === 0) return ''
  return selected
    .map(
      (c) =>
        `- **${c.name}**: ${c.description}\n  Props: ${c.props.map((p) => `${p.name}${p.required ? '*' : ''}: ${p.type}${p.default ? ` = ${p.default}` : ''}`).join(', ')}\n  Usage: \`${c.usage}\``
    )
    .join('\n')
}
