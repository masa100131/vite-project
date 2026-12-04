import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { Header } from './Header'

afterEach(cleanup)

describe('Header', () => {
  it('renders the default logo and navigation links', () => {
    render(<Header />)

    expect(
      screen.getByRole('link', { name: 'XeoryExtension' }),
    ).toHaveAttribute('href', '#')
    expect(
      screen.getByRole('link', { name: '記事ページサンプル' }),
    ).toHaveAttribute('href', '#sample')
    expect(
      screen.getByRole('link', { name: 'Extensionをダウンロード' }),
    ).toHaveAttribute('href', '#download')
  })

  it('renders custom logo and navigation links', () => {
    render(
      <Header
        logo="Example"
        logoHref="/"
        navItems={[{ label: 'About', href: '/about' }]}
      />,
    )

    expect(screen.getByRole('link', { name: 'Example' })).toHaveAttribute(
      'href',
      '/',
    )
    expect(screen.getByRole('link', { name: 'About' })).toHaveAttribute(
      'href',
      '/about',
    )
  })

  it('toggles the menu and closes it after selecting a link', () => {
    render(<Header />)

    const navigation = screen.getByRole('navigation', {
      name: 'メインナビゲーション',
    })

    expect(navigation).not.toHaveClass('is-open')
    fireEvent.click(screen.getByRole('button', { name: 'メニューを開く' }))
    expect(navigation).toHaveClass('is-open')
    expect(
      screen.getByRole('button', { name: 'メニューを閉じる' }),
    ).toHaveAttribute('aria-expanded', 'true')

    fireEvent.click(screen.getByRole('link', { name: '記事ページサンプル' }))
    expect(navigation).not.toHaveClass('is-open')
    expect(
      screen.getByRole('button', { name: 'メニューを開く' }),
    ).toHaveAttribute('aria-expanded', 'false')
  })
})
