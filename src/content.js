// All editable company details live here. Values in [brackets] are placeholders.
export const company = {
  name: 'Techlify Solutions',
  whatsapp: 'https://wa.me/60193636977',
  email: 'techlifysolutions@gmail.com',
  phone: '+60193636977',
  // Web3Forms access key: sends the contact form to your inbox. Get it at https://web3forms.com
  // It is meant to be public, so it is safe to keep here.
  web3formsKey: '2f8aef41-9ed6-4c62-8562-a8c3b27aca80'
}

export const services = [
  {
    icon: 'code',
    title: 'Web & app development',
    text: 'Websites, mobile apps and custom software built around how your business works.',
    items: ['Company websites', 'Mobile apps', 'Internal systems'],
  },
  {
    icon: 'network',
    title: 'IT support & networking',
    text: 'Keep your team connected and your equipment working.',
    items: ['Maintenance and troubleshooting', 'Hardware setup', 'Office networks and Wi-Fi'],
  },
  {
    icon: 'cloud',
    title: 'Cloud & automation',
    text: 'Move to the cloud and take repetitive work off your plate.',
    items: ['Cloud hosting and migration', 'Workflow automation', 'AI integrations'],
  },
]

// Added services. `icon` is an emoji here; the three above use drawn icons.
services.push(
  { icon: '🖥️', title: 'Custom Software', text: 'Systems built around how your business works, from ERP and inventory to booking and billing.' },
  { icon: '🌐', title: 'Web Applications', text: 'Fast, secure websites, customer portals and admin dashboards that work on any device.' },
  { icon: '📱', title: 'Mobile Apps', text: "Android and iOS apps that put your services in your customer's hands." },
  { icon: '⚙️', title: 'Backend and APIs', text: 'Reliable, scalable backends built with Java and Spring Boot, connected to your payment and third-party services.' },
  { icon: '🔗', title: 'System Integration', text: 'Link your existing tools and databases so data flows automatically, with no more double entry.' },
  { icon: '🛠️', title: 'Maintenance and Support', text: 'Bug fixes, upgrades and quick troubleshooting for new and existing systems, even older enterprise ones.' },
  { icon: '💡', title: 'Technical Consulting', text: 'Get honest advice, a clear scope and a cost estimate before you commit to building.' },
  { icon: '🎨', title: 'UI/UX Design', text: 'Clean, simple interfaces so your users find what they need without a manual.' },
)

export const steps = [
  { title: 'Discuss', text: 'We learn what you need and what is getting in the way.' },
  { title: 'Propose', text: 'You get a clear scope, timeline and quotation.' },
  { title: 'Build', text: 'We deliver in stages so you can review as we go.' },
  { title: 'Support', text: 'We stay available after launch for fixes and changes.' },
]

// Example technologies shown in the scrolling strip. Edit to match what you actually use.
export const stack = ['React', 'Node.js', 'TypeScript', 'Python', 'AWS', 'Azure', 'Docker', 'PostgreSQL', 'Linux', 'Networking']

// Client logos. Put each logo file in public/clients/ and set `logo: './clients/name.png'`.
// Entries without a logo show a placeholder tile. Remove the placeholders once real clients are added.
export const clients = [
  { name: 'FiftyOne Solutions', logo: './clients/fiftyone-logo.png' },
  { name: 'Klinik Vistara Healthcare', logo: './clients/vistara-logo-dark.png' },
  { name: 'Ehsan Plant & Property', logo: './clients/ehsan-logo-dark.png' },
]
