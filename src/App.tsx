import './App.css'

function App() {
  return (
    <>
      {/* ── Hero ── */}
      <section className="hero">
        <div className="hero-brand fade-up">TSUKKA</div>
        <div className="hero-brand-sub fade-up fade-up-d1">ツーカー</div>
        <h1 className="hero-tagline fade-up fade-up-d2">話せば、通じる。</h1>
        <p className="hero-desc fade-up fade-up-d3">
          双方向リアルタイムAI通訳サービス。<br />
          スマホだけで、あなたの声が相手の言葉に変わる。
        </p>
        <div className="hero-cta fade-up fade-up-d4">
          <a href="#contact" className="btn btn-gold">無料で試す</a>
          <a href="#features" className="btn btn-ghost">詳しく見る</a>
        </div>
        <p className="hero-price fade-up fade-up-d4">
          対面通訳 50円/分 &middot; グループ通訳 100円/分 &middot; 初回5分無料
        </p>
      </section>

      {/* ── Problem ── */}
      <section className="section">
        <div className="section-inner">
          <h2 className="section-title">こんな課題、ありませんか？</h2>
          <div className="problems">
            <div className="problem-card">
              <div className="problem-card-icon">&#x1f4b8;</div>
              <div className="problem-card-title">通訳が高すぎる</div>
              <p className="problem-card-text">
                プロの通訳を1日雇うと3〜10万円。月に何度も使えるコストではない。
              </p>
            </div>
            <div className="problem-card">
              <div className="problem-card-icon">&#x1f4f1;</div>
              <div className="problem-card-title">翻訳アプリは会話が止まる</div>
              <p className="problem-card-text">
                テキスト字幕を読むだけ。目の前の相手と「会話」にならない。
              </p>
            </div>
            <div className="problem-card">
              <div className="problem-card-icon">&#x1f465;</div>
              <div className="problem-card-title">グループに対応できない</div>
              <p className="problem-card-text">
                ポケトークは1対1。20人のツアーには20台必要になる。
              </p>
            </div>
            <div className="problem-card">
              <div className="problem-card-icon">&#x1f507;</div>
              <div className="problem-card-title">一方通行で質問できない</div>
              <p className="problem-card-text">
                既存の同時通訳サービスはガイドからの一方通行。ゲストの声が届かない。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Features ── */}
      <section id="features" className="section section-alt">
        <div className="section-inner">
          <h2 className="section-title">TSUKKAが解決します</h2>
          <div className="features">
            <div className="feature-card">
              <div className="feature-icon">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{color: 'var(--kin)'}}>
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                </svg>
              </div>
              <div className="feature-title">双方向リアルタイム音声</div>
              <p className="feature-text">
                あなたが話すと相手の言語で音声が流れる。相手が話すとあなたの言語で返ってくる。1〜2秒で。
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{color: 'var(--kin)'}}>
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              </div>
              <div className="feature-title">人数無制限、料金一律</div>
              <p className="feature-text">
                10人でも100人でもグループ通訳は1分100円。QRコードを読むだけで参加。アプリ不要。
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{color: 'var(--kin)'}}>
                  <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                  <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
                </svg>
              </div>
              <div className="feature-title">業界辞書で専門用語も正確</div>
              <p className="feature-text">
                あなたの業界に合わせた辞書をカスタマイズ。使うほど精度が上がる学習機能付き。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── How it works ── */}
      <section className="section">
        <div className="section-inner">
          <h2 className="section-title">使い方はかんたん</h2>
          <div className="steps">
            <div className="step">
              <div className="step-num">1</div>
              <div className="step-content">
                <div className="step-title">スマホでアクセス</div>
                <p className="step-text">ブラウザで開くだけ。アプリのインストール不要。</p>
              </div>
            </div>
            <div className="step">
              <div className="step-num">2</div>
              <div className="step-content">
                <div className="step-title">モードを選択</div>
                <p className="step-text">対面通訳（1対1）またはグループ通訳を選びます。</p>
              </div>
            </div>
            <div className="step">
              <div className="step-num">3</div>
              <div className="step-content">
                <div className="step-title">話すだけ</div>
                <p className="step-text">あなたの声がリアルタイムで翻訳されます。相手の返答も即座に翻訳。</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Use cases ── */}
      <section className="section section-alt">
        <div className="section-inner">
          <h2 className="section-title">利用シーン</h2>
          <div className="usecases">
            <div className="usecase">
              <div className="usecase-icon">&#x1f3ef;</div>
              <div className="usecase-title">観光施設・ツアー</div>
              <p className="usecase-text">酒蔵見学、美術館、寺社仏閣。多言語グループもガイド1人で。</p>
            </div>
            <div className="usecase">
              <div className="usecase-icon">&#x1f3e8;</div>
              <div className="usecase-title">ホテル・飲食店</div>
              <p className="usecase-text">フロント接客、レストランの注文。端末1台で双方向に。</p>
            </div>
            <div className="usecase">
              <div className="usecase-icon">&#x1f3a4;</div>
              <div className="usecase-title">イベント・展示会</div>
              <p className="usecase-text">セミナー、商談会。発言を全員のスマホにリアルタイム配信。</p>
            </div>
            <div className="usecase">
              <div className="usecase-icon">&#x2708;&#xfe0f;</div>
              <div className="usecase-title">海外旅行</div>
              <p className="usecase-text">レンタル不要。自分のスマホで、必要なときだけ。</p>
            </div>
            <div className="usecase">
              <div className="usecase-icon">&#x1f3ae;</div>
              <div className="usecase-title">ゲーム・配信</div>
              <p className="usecase-text">海外プレイヤーとのボイチャ。配信の多言語字幕に。</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Pricing ── */}
      <section id="pricing" className="section">
        <div className="section-inner">
          <h2 className="section-title">料金</h2>
          <p style={{ textAlign: 'center', color: 'var(--shiro-dim)', marginBottom: 32, marginTop: -32, fontSize: 15 }}>
            デポジット（プリペイド）方式。月額固定費なし。使った分だけ。
          </p>
          <div className="pricing-modes">
            <div className="price-card">
              <div className="price-label">対面通訳</div>
              <div className="price-amount">50<span className="price-unit">円/分</span></div>
              <p className="price-note">1対1の対面通訳。端末1台で双方向。</p>
            </div>
            <div className="price-card price-card-featured">
              <div className="price-label">グループ通訳</div>
              <div className="price-amount">100<span className="price-unit">円/分</span></div>
              <p className="price-note">人数無制限。10人でも100人でも同額。</p>
            </div>
            <div className="price-card">
              <div className="price-label">1日パック</div>
              <div className="price-amount">5,000<span className="price-unit">円/日</span></div>
              <p className="price-note">終日使い放題。イベントや長時間ツアーに。</p>
            </div>
          </div>

          <div className="price-sim">
            <div className="price-sim-title">料金シミュレーション</div>
            <table className="sim-table">
              <thead>
                <tr>
                  <th>シーン</th>
                  <th style={{ textAlign: 'right' }}>料金</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>レストランで注文対応（10分）</td>
                  <td>500円</td>
                </tr>
                <tr>
                  <td>酒蔵見学ツアー 20人（1時間）</td>
                  <td>6,000円</td>
                </tr>
                <tr>
                  <td>半日イベント 50人（3時間）</td>
                  <td>18,000円</td>
                </tr>
                <tr>
                  <td>海外旅行 3日間（合計2時間）</td>
                  <td>6,000円</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p style={{ textAlign: 'center', marginTop: 32, fontSize: 15, color: 'var(--kin)' }}>
            初回5分間無料。
          </p>
        </div>
      </section>

      {/* ── Comparison ── */}
      <section className="section section-alt">
        <div className="section-inner">
          <h2 className="section-title">他サービスとの比較</h2>
          <div className="compare-table-wrap">
            <table className="compare-table">
              <thead>
                <tr>
                  <th></th>
                  <th className="th-tsukka">TSUKKA</th>
                  <th>Sentio（ポケトーク）</th>
                  <th>通訳派遣</th>
                  <th>MS Translator</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>双方向音声</td>
                  <td className="col-tsukka"><span className="badge-yes">対応</span></td>
                  <td><span className="badge-no">非対応</span></td>
                  <td><span className="badge-yes">対応</span></td>
                  <td><span className="badge-mid">低品質</span></td>
                </tr>
                <tr>
                  <td>翻訳速度</td>
                  <td className="col-tsukka">1〜2秒</td>
                  <td>5〜10秒</td>
                  <td>リアルタイム</td>
                  <td>数秒</td>
                </tr>
                <tr>
                  <td>参加人数</td>
                  <td className="col-tsukka">無制限</td>
                  <td>500人</td>
                  <td>1対1</td>
                  <td>100人</td>
                </tr>
                <tr>
                  <td>人数追加コスト</td>
                  <td className="col-tsukka"><span className="badge-yes">なし</span></td>
                  <td><span className="badge-yes">なし</span></td>
                  <td><span className="badge-no">通訳者追加</span></td>
                  <td><span className="badge-yes">なし</span></td>
                </tr>
                <tr>
                  <td>時間制限</td>
                  <td className="col-tsukka"><span className="badge-yes">なし</span></td>
                  <td><span className="badge-no">90分で停止</span></td>
                  <td>契約次第</td>
                  <td>100h/月</td>
                </tr>
                <tr>
                  <td>業界辞書</td>
                  <td className="col-tsukka"><span className="badge-yes">カスタム可</span></td>
                  <td><span className="badge-no">なし</span></td>
                  <td>通訳者次第</td>
                  <td><span className="badge-no">なし</span></td>
                </tr>
                <tr>
                  <td>月額固定費</td>
                  <td className="col-tsukka"><span className="badge-yes">なし</span></td>
                  <td>3,300円</td>
                  <td>-</td>
                  <td><span className="badge-yes">なし</span></td>
                </tr>
                <tr>
                  <td>20人 1時間</td>
                  <td className="col-tsukka" style={{ color: 'var(--kin)', fontWeight: 600 }}>6,000円</td>
                  <td>3,300円/月</td>
                  <td>50,000円</td>
                  <td>無料</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="section">
        <div className="section-inner">
          <h2 className="section-title">よくある質問</h2>
          <div className="faq-list">
            <div className="faq-item">
              <div className="faq-q">Q. アプリのインストールは必要ですか？</div>
              <p className="faq-a">不要です。ブラウザだけで動きます。ゲストはQRコードを読むだけで参加できます。</p>
            </div>
            <div className="faq-item">
              <div className="faq-q">Q. 対応言語は？</div>
              <p className="faq-a">英語・中国語・韓国語・タガログ語・フランス語・スペイン語に対応。順次拡大中です。</p>
            </div>
            <div className="faq-item">
              <div className="faq-q">Q. インターネット環境は必要ですか？</div>
              <p className="faq-a">はい。Wi-Fiまたはモバイル回線が必要です。</p>
            </div>
            <div className="faq-item">
              <div className="faq-q">Q. セキュリティは大丈夫ですか？</div>
              <p className="faq-a">通信はすべて暗号化されています。会話データは翻訳処理後に破棄され、保存されません。</p>
            </div>
            <div className="faq-item">
              <div className="faq-q">Q. 専門用語は正しく翻訳されますか？</div>
              <p className="faq-a">業界辞書をカスタマイズできます。導入時にお客様の業界用語を登録し、使うほど精度が上がります。</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section id="contact" className="cta">
        <h2 className="cta-title">まずは無料で試してみませんか？</h2>
        <p className="cta-text">初回5分間無料。アカウント登録だけですぐに使えます。</p>
        <a href="https://sake-translate.vercel.app" className="btn btn-gold" target="_blank" rel="noopener noreferrer">
          無料で始める
        </a>
      </section>

      {/* ── Footer ── */}
      <footer className="footer">
        <p>TSUKKA（ツーカー）&mdash; 金井酒造店</p>
      </footer>
    </>
  )
}

export default App
