import { useState } from 'react';
import { ArrowUpRight, Check, Copy, FileText, Mail } from 'lucide-react';
import { APP_ADS_LINE, APP_INFO } from './utils/appAds';

export default function App() {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(APP_INFO.supportEmail);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F7F4] text-[#171717]">
      <header className="w-full border-b border-black/[0.08] bg-[#F8F7F4]">
        <div className="mx-auto max-w-5xl px-6 py-4 flex items-center justify-between gap-8">
          <a
            href="/"
            className="text-base font-bold tracking-tight text-[#171717] whitespace-nowrap shrink-0"
          >
            {APP_INFO.name}
          </a>

          <nav
            aria-label="Điều hướng chính"
            className="hidden sm:flex items-center gap-6 text-sm text-[#525252]"
          >
            <a
              href="#gioi-thieu"
              className="hover:text-[#171717] transition-colors whitespace-nowrap shrink-0"
            >
              Giới thiệu
            </a>
            <a
              href="#ho-tro"
              className="hover:text-[#171717] transition-colors whitespace-nowrap shrink-0"
            >
              Hỗ trợ
            </a>
            <a
              href={APP_INFO.appAdsPath}
              className="hover:text-[#171717] transition-colors whitespace-nowrap shrink-0"
            >
              app-ads.txt
            </a>
          </nav>

          <a
            href={APP_INFO.productUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#B91C1C] hover:bg-[#991B1B] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C]"
          >
            <span>Trang giới thiệu</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </header>

      <main className="flex-1 w-full">
        <section
          id="gioi-thieu"
          className="mx-auto max-w-5xl px-6 pt-12 pb-10 sm:pt-16 sm:pb-12"
        >
          <div className="max-w-2xl">
            <p className="text-sm text-[#525252] mb-3">
              Ứng dụng {APP_INFO.platform}
              <span aria-hidden="true" className="mx-2 text-[#A3A3A3]">
                ·
              </span>
              Phát triển bởi {APP_INFO.developer}
            </p>

            <h1 className="text-[clamp(2.25rem,4.5vw,3.5rem)] font-bold tracking-tight leading-[1.1] text-[#171717] text-balance">
              {APP_INFO.name} cho iOS
            </h1>

            <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#404040] max-w-[60ch]">
              Tra cứu lịch âm dương, ngày tốt xấu, tiết khí và các ngày lễ truyền thống Việt Nam
              trên iPhone và iPad với giao diện rõ ràng, nhẹ nhàng và dễ sử dụng hằng ngày.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={APP_INFO.productUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-3 text-sm font-semibold text-white bg-[#B91C1C] hover:bg-[#991B1B] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C]"
              >
                <span>Mở trang giới thiệu chính</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href={APP_INFO.appAdsPath}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-3 text-sm font-semibold text-[#171717] bg-white hover:bg-[#F3F2EE] border border-black/[0.12] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717]"
              >
                <FileText className="w-4 h-4 text-[#525252]" aria-hidden="true" />
                <span>Kiểm tra /app-ads.txt</span>
              </a>
            </div>
          </div>
        </section>

        <section
          id="ho-tro"
          aria-labelledby="developer-info-heading"
          className="mx-auto max-w-5xl px-6 pb-14"
        >
          <div className="border-t border-black/[0.08] pt-10 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 items-stretch">
            <div className="md:col-span-6">
              <h2
                id="developer-info-heading"
                className="text-lg font-semibold tracking-tight text-[#171717]"
              >
                Thông tin nhà phát triển & hỗ trợ
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#525252] max-w-[50ch]">
                Mọi phản hồi, yêu cầu hỗ trợ kỹ thuật hoặc góp ý tính năng cho ứng dụng{' '}
                {APP_INFO.name} xin vui lòng liên hệ trực tiếp qua email bên dưới.
              </p>

              <dl className="mt-5 space-y-3.5 text-sm">
                <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3 border-b border-black/[0.06] pb-3">
                  <dt className="w-32 shrink-0 text-[#525252]">Ứng dụng</dt>
                  <dd className="font-semibold text-[#171717]">
                    {APP_INFO.name} ({APP_INFO.platform})
                  </dd>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3 border-b border-black/[0.06] pb-3">
                  <dt className="w-32 shrink-0 text-[#525252]">Nhà phát triển</dt>
                  <dd className="font-semibold text-[#171717]">{APP_INFO.developer}</dd>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 pb-1">
                  <dt className="w-32 shrink-0 text-[#525252]">Email hỗ trợ</dt>
                  <dd className="flex flex-wrap items-center gap-2.5">
                    <a
                      href={`mailto:${APP_INFO.supportEmail}`}
                      className="inline-flex items-center gap-1.5 font-semibold text-[#171717] underline decoration-black/25 underline-offset-4 hover:decoration-[#B91C1C] hover:text-[#B91C1C] transition-colors"
                    >
                      <Mail className="w-4 h-4 text-[#525252]" aria-hidden="true" />
                      <span>{APP_INFO.supportEmail}</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-1.5 min-h-[34px] px-2.5 py-1 text-xs font-semibold text-[#404040] bg-white hover:bg-[#F3F2EE] border border-black/[0.12] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717]"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#15803D]" aria-hidden="true" />
                          <span>Đã sao chép</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Sao chép</span>
                        </>
                      )}
                    </button>
                  </dd>
                </div>
              </dl>
            </div>

            <div className="md:col-span-6 bg-white border border-black/[0.08] rounded-xl p-6 flex flex-col justify-between">
              <div>
                <h2 className="text-lg font-semibold tracking-tight text-[#171717]">
                  Xác minh app-ads.txt
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#525252]">
                  Tệp <code className="text-[#171717]">/app-ads.txt</code> được lưu tại thư mục
                  gốc tên miền và trả về văn bản thuần (HTTP 200) không chuyển hướng.
                </p>

                <div className="mt-5 bg-[#F8F7F4] border border-black/[0.08] rounded-lg px-3.5 py-3.5">
                  <code className="block text-[11.5px] sm:text-[12px] tracking-tight leading-relaxed text-[#171717] break-all sm:break-normal">
                    {APP_ADS_LINE}
                  </code>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-black/[0.06] flex flex-wrap items-center justify-between gap-3 text-sm">
                <span className="text-[#525252]">{APP_INFO.publisherDomain}</span>
                <a
                  href={APP_INFO.appAdsPath}
                  className="inline-flex items-center gap-1.5 font-semibold text-[#B91C1C] hover:text-[#991B1B] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Mở tệp /app-ads.txt</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="w-full border-t border-black/[0.08] bg-[#F8F7F4]">
        <div className="mx-auto max-w-5xl px-6 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#525252]">
          <p>
            © {new Date().getFullYear()} {APP_INFO.developer} · {APP_INFO.name} ({APP_INFO.platform})
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <a
              href={APP_INFO.productUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#171717] transition-colors whitespace-nowrap"
            >
              Trang giới thiệu chính
            </a>
            <a
              href={`mailto:${APP_INFO.supportEmail}`}
              className="hover:text-[#171717] transition-colors whitespace-nowrap"
            >
              {APP_INFO.supportEmail}
            </a>
            <a
              href={APP_INFO.appAdsPath}
              className="hover:text-[#171717] transition-colors whitespace-nowrap"
            >
              /app-ads.txt
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
