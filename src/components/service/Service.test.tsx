import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { Service } from './Service'

afterEach(cleanup)

describe('Service', () => {
  it('displays the service information and action link', () => {
    render(
      <Service
        title="Xeoryカスタマイズ"
        subtitle="Xeory Customize"
        href="https://example.com/services/customize"
        linkLabel="カスタマイズ事例を見る"
      />,
    )

    expect(
      screen.getByRole('heading', { name: 'Xeoryカスタマイズ' }),
    ).toBeInTheDocument()
    expect(screen.getByText('Xeory Customize')).toBeInTheDocument()
    expect(
      screen.getByRole('link', { name: 'カスタマイズ事例を見る' }),
    ).toHaveAttribute('href', 'https://example.com/services/customize')
  })
})
