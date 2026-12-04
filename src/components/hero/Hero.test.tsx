import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { Hero } from './Hero'

afterEach(cleanup)

describe('Hero', () => {
  it('renders the default title and description', () => {
    render(<Hero />)

    expect(
      screen.getByRole('heading', { name: 'Xeory Extension' }),
    ).toBeInTheDocument()
    expect(
      screen.getByText(
        'Xeory Extensionはワンコラムのサイト型テーマです。ユーザーに対して重要なコンテンツを効率的に届けられるようにデザインされています。5種類のカラーバリエーションを用意しています。',
      ),
    ).toBeInTheDocument()
  })

  it('renders the provided title and description', () => {
    render(
      <Hero title="製品紹介" description="サービスの特徴をご紹介します。" />,
    )

    expect(
      screen.getByRole('heading', { name: '製品紹介' }),
    ).toBeInTheDocument()
    expect(
      screen.getByText('サービスの特徴をご紹介します。'),
    ).toBeInTheDocument()
  })
})
