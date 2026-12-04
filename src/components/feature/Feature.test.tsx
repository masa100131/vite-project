import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { Feature } from './Feature'

afterEach(cleanup)

describe('Feature', () => {
  it('displays feature content and uses defaults for optional props', () => {
    render(
      <Feature
        number={1}
        title="モバイル対応"
        subtitle="Mobile Responsive"
        text="スマートフォンでも快適に表示されます。"
      />
    )

    const article = screen.getByRole('article')
    const link = screen.getByRole('link', { name: '詳しく見る' })

    expect(screen.getByText('1')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'モバイル対応' })).toBeInTheDocument()
    expect(screen.getByText('Mobile Responsive')).toBeInTheDocument()
    expect(screen.getByText('スマートフォンでも快適に表示されます。')).toBeInTheDocument()
    expect(link).toHaveAttribute('href', '#')
    expect(article).toHaveClass('feature')
    expect(article).not.toHaveClass('feature-reverse')
    expect(article.style.getPropertyValue('--feature-image')).toBe('none')
  })

  it('applies the provided link, image, and reverse layout', () => {
    render(
      <Feature
        number={2}
        title="HTML5デザイン"
        subtitle="HTML5 Design"
        text="HTML5でデザインされています。"
        href="/features/html5"
        imageSrc="/images/html5.jpg"
        reverse
      />
    )

    const article = screen.getByRole('article')

    expect(screen.getByRole('link', { name: '詳しく見る' })).toHaveAttribute(
      'href',
      '/features/html5'
    )
    expect(article).toHaveClass('feature-reverse')
    expect(article.style.getPropertyValue('--feature-image')).toBe(
      'url("/images/html5.jpg")'
    )
  })
})
