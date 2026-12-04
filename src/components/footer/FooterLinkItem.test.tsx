import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { FooterLinkItem } from './FooterLinkItem'

afterEach(cleanup)

describe('FooterLinkItem', () => {
  it('renders the link and marks its decorative icon as hidden', () => {
    render(
      <ul>
        <FooterLinkItem label="GitHub" href="https://github.com" icon="GH" />
      </ul>,
    )

    expect(screen.getByRole('link', { name: 'GitHub' })).toHaveAttribute(
      'href',
      'https://github.com',
    )
    expect(screen.getByText('GH')).toHaveAttribute('aria-hidden', 'true')
  })

  it('renders the link without an icon when none is provided', () => {
    render(
      <ul>
        <FooterLinkItem label="Documentation" href="/docs" />
      </ul>,
    )

    expect(screen.getByRole('link', { name: 'Documentation' })).toHaveAttribute(
      'href',
      '/docs',
    )
  })
})
