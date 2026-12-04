import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { CompanyField } from './CompanyField'

afterEach(cleanup)

describe('CompanyField', () => {
  it('displays the company field label and value', () => {
    render(
      <dl>
        <CompanyField label="会社名" value="株式会社サンプル" />
      </dl>,
    )

    expect(screen.getByText('会社名')).toBeInTheDocument()
    expect(screen.getByText('株式会社サンプル')).toBeInTheDocument()
  })
})
