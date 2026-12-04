import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { SectionTitle } from './SectionTitle'

afterEach(cleanup)

describe('SectionTitle', () => {
  it('displays the section title and label', () => {
    render(<SectionTitle title="サービス紹介" label="service" />)

    expect(
      screen.getByRole('heading', { name: 'サービス紹介' }),
    ).toBeInTheDocument()
    expect(screen.getByText('service')).toBeInTheDocument()
  })
})
