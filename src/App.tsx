import './App.css'

/* ── SVG Pictograms ── */
const Ico = {
  mic: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="9" y="2" width="6" height="11" rx="3" />
      <path d="M5 10a7 7 0 0 0 14 0" />
      <line x1="12" y1="19" x2="12" y2="22" />
    </svg>
  ),
  globe: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  ),
  group: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="7" r="3" />
      <path d="M12 13c-3.3 0-6 2-6 4.5V19h12v-1.5c0-2.5-2.7-4.5-6-4.5z" />
      <circle cx="4" cy="9" r="2" />
      <path d="M1 17c0-1.7 1.3-3 3-3s3 1.3 3 3" />
      <circle cx="20" cy="9" r="2" />
      <path d="M17 17c0-1.7 1.3-3 3-3s3 1.3 3 3" />
    </svg>
  ),
  dual: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="7" cy="8" r="3" />
      <path d="M3 19c0-2.2 1.8-4 4-4s4 1.8 4 4" />
      <circle cx="17" cy="8" r="3" />
      <path d="M13 19c0-2.2 1.8-4 4-4s4 1.8 4 4" />
      <path d="M10 12h4M13 10l2 2-2 2" />
    </svg>
  ),
  chat: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </svg>
  ),
  book: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
    </svg>
  ),
  qr: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" />
      <rect x="3" y="14" width="7" height="7" /><rect x="14" y="14" width="3" height="3" />
      <rect x="18" y="18" width="3" height="3" /><rect x="14" y="18" width="3" height="3" />
      <rect x="18" y="14" width="3" height="3" />
    </svg>
  ),
  wallet: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="5" width="20" height="14" rx="2" />
      <path d="M16 12h.01" />
      <path d="M2 10h20" />
    </svg>
  ),
  clock: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  ),
  shield: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2L3 7v6c0 5.25 3.84 10.14 9 11 5.16-.86 9-5.75 9-11V7l-9-5z" />
      <polyline points="9 12 11 14 15 10" />
    </svg>
  ),
  temple: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 21h18M5 21V11l7-7 7 7v10" />
      <path d="M9 21v-5h6v5" />
    </svg>
  ),
  hotel: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="2" width="16" height="20" rx="1" />
      <path d="M9 22V12h6v10M8 6h.01M12 6h.01M16 6h.01M8 10h.01M12 10h.01M16 10h.01" />
    </svg>
  ),
  stage: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="3" width="20" height="14" rx="2" />
      <path d="M8 21h8M12 17v4" />
    </svg>
  ),
  plane: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17.8 19.2L16 11l3.5-3.5C20.9 6.1 22 4 20 2s-4.1.9-5.5 2.3L11 8 2.8 6.2c-.5-.1-.9.4-.6.8l4.5 6.2-2.2 2.2c-.3.3-.1.8.3.8H9l.7 3.8c.1.5.7.6.9.2l2.2-3.4 6.2 4.5c.4.3.9-.1.8-.6z" />
    </svg>
  ),
  gamepad: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 11h4M8 9v4" />
      <line x1="15" y1="12" x2="15.01" y2="12" />
      <line x1="18" y1="10" x2="18.01" y2="10" />
      <path d="M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.544-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z" />
    </svg>
  ),
  wave: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 12c1.5-3 4-5 6-5s3 2 4 2 2.5-2 4-2 4.5 2 6 5" />
      <path d="M2 17c1.5-3 4-5 6-5s3 2 4 2 2.5-2 4-2 4.5 2 6 5" />
    </svg>
  ),
}

function App() {
  return (
    <>
      {/* ── Hero with live translation demo ── */}
      <section className="hero">
        <div className="hero-glow" />
        <div className="hero-brand fade-up">TSUKKA</div>
        <div className="hero-brand-sub fade-up fade-up-d1">ツーカー</div>
        <h1 className="hero-tagline fade-up fade-up-d2">話せば、通じる。</h1>

        {/* Live translation demo */}
        <div className="hero-demo fade-up fade-up-d3">
          <div className="demo-bubble demo-bubble-ja">
            <div className="demo-lang">JA</div>
            <div className="demo-text">
              <span className="demo-char" style={{'--i': 0} as React.CSSProperties}>こ</span>
              <span className="demo-char" style={{'--i': 1} as React.CSSProperties}>の</span>
              <span className="demo-char" style={{'--i': 2} as React.CSSProperties}>お</span>
              <span className="demo-char" style={{'--i': 3} as React.CSSProperties}>酒</span>
              <span className="demo-char" style={{'--i': 4} as React.CSSProperties}>は</span>
              <span className="demo-char" style={{'--i': 5} as React.CSSProperties}>山</span>
              <span className="demo-char" style={{'--i': 6} as React.CSSProperties}>廃</span>
              <span className="demo-char" style={{'--i': 7} as React.CSSProperties}>仕</span>
              <span className="demo-char" style={{'--i': 8} as React.CSSProperties}>込</span>
              <span className="demo-char" style={{'--i': 9} as React.CSSProperties}>み</span>
              <span className="demo-char" style={{'--i': 10} as React.CSSProperties}>で</span>
              <span className="demo-char" style={{'--i': 11} as React.CSSProperties}>す</span>
            </div>
            <div className="demo-wave">
              {[...Array(12)].map((_, i) => <span key={i} className="demo-wave-bar" style={{'--i': i} as React.CSSProperties} />)}
            </div>
          </div>

          <div className="demo-arrow">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--kin)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </div>

          <div className="demo-translations">
            <div className="demo-bubble demo-bubble-en">
              <div className="demo-lang">EN</div>
              <div className="demo-text demo-text-translated">This sake is brewed using the yamahai method</div>
              <div className="demo-latency">1.2s</div>
            </div>
            <div className="demo-bubble demo-bubble-zh">
              <div className="demo-lang">ZH</div>
              <div className="demo-text demo-text-translated">&#36825;&#27454;&#37202;&#37319;&#29992;&#23665;&#24223;&#37247;&#36896;&#27861;</div>
              <div className="demo-latency">1.4s</div>
            </div>
            <div className="demo-bubble demo-bubble-ko">
              <div className="demo-lang">KO</div>
              <div className="demo-text demo-text-translated">&#51060; &#49696;&#51008; &#50556;&#47560;&#54616;&#51060; &#48169;&#49885;&#51004;&#47196; &#50577;&#51312;&#46104;&#50632;&#49845;&#45768;&#45796;</div>
              <div className="demo-latency">1.3s</div>
            </div>
          </div>
        </div>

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
          <h2 className="section-title">通訳の課題</h2>
          <div className="problems">
            <div className="problem-card">
              <div className="problem-card-icon">{Ico.wallet}</div>
              <div className="problem-card-title">通訳が高すぎる</div>
              <p className="problem-card-text">
                プロの通訳を1日雇うと3〜10万円。月に何度も使えるコストではない。
              </p>
            </div>
            <div className="problem-card">
              <div className="problem-card-icon">{Ico.chat}</div>
              <div className="problem-card-title">翻訳アプリは会話が止まる</div>
              <p className="problem-card-text">
                テキスト字幕を読むだけ。目の前の相手と「会話」にならない。
              </p>
            </div>
            <div className="problem-card">
              <div className="problem-card-icon">{Ico.group}</div>
              <div className="problem-card-title">グループに対応できない</div>
              <p className="problem-card-text">
                ポケトークは1対1。20人のツアーには20台必要になる。
              </p>
            </div>
            <div className="problem-card">
              <div className="problem-card-icon">{Ico.wave}</div>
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
              <div className="feature-icon">{Ico.dual}</div>
              <div className="feature-title">双方向リアルタイム音声</div>
              <p className="feature-text">
                あなたが話すと相手の言語で音声が流れる。相手が話すとあなたの言語で返ってくる。1〜2秒で。
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">{Ico.group}</div>
              <div className="feature-title">人数無制限、料金一律</div>
              <p className="feature-text">
                10人でも100人でもグループ通訳は1分100円。QRコードを読むだけで参加。アプリ不要。
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">{Ico.book}</div>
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
          <h2 className="section-title">使い方</h2>
          <div className="steps">
            <div className="step">
              <div className="step-num"><span className="step-ico">{Ico.globe}</span></div>
              <div className="step-content">
                <div className="step-title">ブラウザでアクセス</div>
                <p className="step-text">アプリのインストール不要。スマホのブラウザで開くだけ。</p>
              </div>
            </div>
            <div className="step">
              <div className="step-num"><span className="step-ico">{Ico.mic}</span></div>
              <div className="step-content">
                <div className="step-title">マイクをON</div>
                <p className="step-text">対面通訳かグループ通訳を選択。グループならQRコードでゲストを招待。</p>
              </div>
            </div>
            <div className="step">
              <div className="step-num"><span className="step-ico">{Ico.chat}</span></div>
              <div className="step-content">
                <div className="step-title">話すだけ</div>
                <p className="step-text">あなたの声がリアルタイムで翻訳。相手の返答も即座にあなたの言語で届く。</p>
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
              <div className="usecase-icon">{Ico.temple}</div>
              <div className="usecase-title">観光施設・ツアー</div>
              <p className="usecase-text">酒蔵見学、美術館、寺社仏閣。多言語グループもガイド1人で。</p>
            </div>
            <div className="usecase">
              <div className="usecase-icon">{Ico.hotel}</div>
              <div className="usecase-title">ホテル・飲食店</div>
              <p className="usecase-text">フロント接客、レストランの注文。端末1台で双方向に。</p>
            </div>
            <div className="usecase">
              <div className="usecase-icon">{Ico.stage}</div>
              <div className="usecase-title">イベント・展示会</div>
              <p className="usecase-text">セミナー、商談会。発言を全員のスマホにリアルタイム配信。</p>
            </div>
            <div className="usecase">
              <div className="usecase-icon">{Ico.plane}</div>
              <div className="usecase-title">海外旅行</div>
              <p className="usecase-text">レンタル不要。自分のスマホで、必要なときだけ。</p>
            </div>
            <div className="usecase">
              <div className="usecase-icon">{Ico.gamepad}</div>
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
          <p className="section-lead">
            デポジット（プリペイド）方式。月額固定費なし。使った分だけ。
          </p>
          <div className="pricing-modes">
            <div className="price-card">
              <div className="price-icon">{Ico.dual}</div>
              <div className="price-label">対面通訳</div>
              <div className="price-amount">50<span className="price-unit">円/分</span></div>
              <p className="price-note">1対1の対面通訳。端末1台で双方向。</p>
            </div>
            <div className="price-card price-card-featured">
              <div className="price-icon">{Ico.group}</div>
              <div className="price-label">グループ通訳</div>
              <div className="price-amount">100<span className="price-unit">円/分</span></div>
              <p className="price-note">人数無制限。10人でも100人でも同額。</p>
            </div>
            <div className="price-card">
              <div className="price-icon">{Ico.clock}</div>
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
                <tr><td>レストランで注文対応（10分）</td><td>500円</td></tr>
                <tr><td>酒蔵見学ツアー 20人（1時間）</td><td>6,000円</td></tr>
                <tr><td>半日イベント 50人（3時間）</td><td>18,000円</td></tr>
                <tr><td>海外旅行 3日間（合計2時間）</td><td>6,000円</td></tr>
              </tbody>
            </table>
          </div>
          <p className="section-accent">初回5分間無料。</p>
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
                  <th>Sentio</th>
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
              <div className="faq-q"><span className="faq-ico">{Ico.qr}</span>アプリのインストールは必要ですか？</div>
              <p className="faq-a">不要です。ブラウザだけで動きます。ゲストはQRコードを読むだけで参加できます。</p>
            </div>
            <div className="faq-item">
              <div className="faq-q"><span className="faq-ico">{Ico.globe}</span>対応言語は？</div>
              <p className="faq-a">英語・中国語・韓国語・タガログ語・フランス語・スペイン語に対応。順次拡大中です。</p>
            </div>
            <div className="faq-item">
              <div className="faq-q"><span className="faq-ico">{Ico.wave}</span>インターネット環境は必要ですか？</div>
              <p className="faq-a">はい。Wi-Fiまたはモバイル回線が必要です。</p>
            </div>
            <div className="faq-item">
              <div className="faq-q"><span className="faq-ico">{Ico.shield}</span>セキュリティは大丈夫ですか？</div>
              <p className="faq-a">通信はすべて暗号化されています。会話データは翻訳処理後に破棄され、保存されません。</p>
            </div>
            <div className="faq-item">
              <div className="faq-q"><span className="faq-ico">{Ico.book}</span>専門用語は正しく翻訳されますか？</div>
              <p className="faq-a">業界辞書をカスタマイズできます。導入時にお客様の業界用語を登録し、使うほど精度が上がります。</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section id="contact" className="cta">
        <h2 className="cta-title">まずは無料で試してみませんか？</h2>
        <p className="cta-text">初回5分間無料。アカウント登録だけですぐに使えます。</p>
        <a href="https://sake-translate.vercel.app" className="btn btn-gold btn-lg" target="_blank" rel="noopener noreferrer">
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
