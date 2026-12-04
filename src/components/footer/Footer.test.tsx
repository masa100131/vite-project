import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { Footer } from './Footer'

afterEach(cleanup)

describe('Footer', () => {
  it('renders configured branding, links, and copyright', () => {
    render(
      <Footer
        logo="Sample Site"
        menuLinks={[{ label: 'About', href: '/about' }]}
        socialLinks={[{ label: 'Social', href: '/social', icon: 'S' }]}
        copyright="© Sample Site"
      />,
    )

    expect(screen.getByText('Sample Site')).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: 'メニュー' }),
    ).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'About' })).toHaveAttribute(
      'href',
      '/about',
    )
    expect(
      screen.getByRole('heading', { name: 'ソーシャルメディア' }),
    ).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Social' })).toHaveAttribute(
      'href',
      '/social',
    )
    expect(screen.getByText('© Sample Site')).toBeInTheDocument()
  })

  it('renders the default footer content', () => {
    render(<Footer />)

    expect(screen.getByText('XeoryExtension')).toBeInTheDocument()
    expect(
      screen.getByRole('link', { name: '記事ページサンプル' }),
    ).toHaveAttribute('href', 'https://xeory.jp/extension/sample')
    expect(screen.getByRole('link', { name: 'Facebook' })).toHaveAttribute(
      'href',
      'https://www.facebook.com/BazuBu',
    )
    expect(
      screen.getByText('© Copyright 2026 XeoryExtension. All rights reserved.'),
    ).toBeInTheDocument()
  })
})
