import { Container } from '../components/layout/Container'
import { Section } from '../components/layout/Section'
import { ButtonLink } from '../components/ui/Button'

export function Footer() {
  return (
    <Section as="footer" id="about" className="border-t border-border bg-background py-12">
      <Container className="flex flex-col items-center justify-between gap-6 sm:flex-row">
        <img
          src="/koffi_logo.svg"
          alt="KOFFI"
          width={107}
          height={22}
          className="h-5 w-auto brightness-0"
        />
        <p className="text-center text-sm text-muted sm:text-left">
          Day 01 · 30 days of landing pages
        </p>
        <ButtonLink href="#shop" variant="primary" size="sm">
          Shop our Koffi
        </ButtonLink>
      </Container>
    </Section>
  )
}
