import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import App from './App';
import { SETTINGS_KEY } from './domain/storage';

describe('App', () => {
  beforeEach(() => {
    localStorage.clear();
  });
  afterEach(() => {
    vi.useRealTimers();
  });

  it('初期都市の時刻カードを表示する', () => {
    render(<App />);
    expect(screen.getByRole('heading', { name: '世界時計ツール' })).toBeInTheDocument();
    for (const name of ['東京', 'ロンドン', 'パリ', 'ニューヨーク', 'ロサンゼルス', 'シドニー']) {
      expect(screen.getByLabelText(`${name}の時刻`)).toBeInTheDocument();
    }
    expect(screen.getByLabelText('東京の時刻')).toHaveTextContent('Asia/Tokyo');
  });

  it('保存済み設定を復元する', () => {
    localStorage.setItem(
      SETTINGS_KEY,
      JSON.stringify({ version: 1, settings: { cityIds: ['seoul'], hour12: true } }),
    );
    render(<App />);
    expect(screen.getByLabelText('ソウルの時刻')).toBeInTheDocument();
    expect(screen.queryByLabelText('東京の時刻')).not.toBeInTheDocument();
    // 最後の1都市は削除できない
    expect(screen.getByRole('button', { name: 'ソウルを削除' })).toBeDisabled();
  });

  it('都市を削除すると保存される', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole('button', { name: 'パリを削除' }));
    expect(screen.queryByLabelText('パリの時刻')).not.toBeInTheDocument();
    const saved = JSON.parse(localStorage.getItem(SETTINGS_KEY) ?? '{}') as {
      settings: { cityIds: string[] };
    };
    expect(saved.settings.cityIds).not.toContain('paris');
  });

  it('都市を追加できる', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole('combobox', { name: '追加する都市' }));
    await user.click(await screen.findByText('ソウル（韓国）'));
    await user.click(screen.getByRole('button', { name: '都市を追加' }));
    expect(screen.getByLabelText('ソウルの時刻')).toBeInTheDocument();
  });

  it('12時間表示に切り替えると保存される', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByText('12時間'));
    expect(screen.getByLabelText('東京の時刻')).toHaveTextContent(/午前|午後/);
    const saved = JSON.parse(localStorage.getItem(SETTINGS_KEY) ?? '{}') as {
      settings: { hour12: boolean };
    };
    expect(saved.settings.hour12).toBe(true);
  });

  it('初期設定に戻すボタンが働く', async () => {
    const user = userEvent.setup();
    localStorage.setItem(
      SETTINGS_KEY,
      JSON.stringify({ version: 1, settings: { cityIds: ['seoul'], hour12: true } }),
    );
    render(<App />);
    await user.click(screen.getByRole('button', { name: '初期設定に戻す' }));
    expect(screen.getByLabelText('東京の時刻')).toBeInTheDocument();
    expect(screen.queryByLabelText('ソウルの時刻')).not.toBeInTheDocument();
  });

  it('1秒ごとに時刻が更新される', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-01-15T00:00:00Z'));
    render(<App />);
    expect(screen.getByLabelText('東京の時刻')).toHaveTextContent('09:00:00');
    act(() => {
      vi.advanceTimersByTime(1000);
    });
    expect(screen.getByLabelText('東京の時刻')).toHaveTextContent('09:00:01');
  });
});
