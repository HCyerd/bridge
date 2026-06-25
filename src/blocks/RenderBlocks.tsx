import { HeroBlock } from './Hero'
import { CardsBlock } from './Cards'
import { ContactFormBlock } from './ContactForm'
const blocks: any = { hero: HeroBlock, cards: CardsBlock, contactForm: ContactFormBlock }
export const RenderBlocks = ({ layout }: any) => (
  <>{layout?.map((b: any, i: number) => { const C = blocks[b.blockType]; return C ? <C key={i} {...b} /> : null })}</>
)
