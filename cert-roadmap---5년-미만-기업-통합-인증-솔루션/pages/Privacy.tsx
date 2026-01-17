import React from 'react';

const Privacy: React.FC = () => {
  return (
    <div className="py-24 bg-white min-h-screen">
      <div className="container mx-auto px-4 md:px-8 max-w-4xl">
        <h1 className="text-4xl font-extrabold mb-8 text-gray-900">개인정보처리방침</h1>

        <div className="p-4 bg-gray-50 border border-gray-100 rounded-xl text-sm text-gray-600 mb-10">
          본 문서는 랜딩페이지용 기본 템플릿입니다. 실제 운영 시에는 수집 항목·보관 기간·처리 위탁 등
          귀사의 운영 정책에 맞게 수정하고, 필요한 경우 법률 전문가 검토를 권장합니다.
        </div>

        <div className="space-y-10 text-gray-700 leading-relaxed">
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-gray-900">1. 수집하는 개인정보 항목</h2>
            <ul className="list-disc pl-5 space-y-1">
              <li>필수: 기업명, 업종, 설립연도, 직원 수, 문의 내용, 연락처(이메일 또는 전화번호)</li>
              <li>선택: 매출 구간, 보유 인증, 목표(정책자금/R&D/입찰/납품/투자 등)</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-gray-900">2. 개인정보의 수집 및 이용 목적</h2>
            <ul className="list-disc pl-5 space-y-1">
              <li>무료 진단 서비스 제공 및 상담 응대</li>
              <li>문의 처리 결과 안내 및 후속 커뮤니케이션</li>
              <li>서비스 개선을 위한 내부 분석(식별 정보는 최소화)</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-gray-900">3. 보유 및 이용 기간</h2>
            <p>
              수집된 개인정보는 수집·이용 목적 달성 시까지 보관하며, 이용 목적이 달성된 후에는 지체 없이 파기합니다.
              단, 관계 법령에 따라 보존이 필요한 경우 해당 기간 동안 보관할 수 있습니다.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-gray-900">4. 개인정보의 제3자 제공</h2>
            <p>
              원칙적으로 이용자의 개인정보를 제3자에게 제공하지 않습니다. 다만, 법령에 근거가 있거나 이용자가 사전에 동의한 경우에 한해 제공될 수 있습니다.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-gray-900">5. 개인정보 처리 위탁</h2>
            <p>
              원활한 서비스 제공을 위해 개인정보 처리를 외부에 위탁할 수 있으며, 위탁 시 관련 법령에 따라 안전하게 관리·감독합니다.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-gray-900">6. 이용자의 권리</h2>
            <p>
              이용자는 언제든지 개인정보 열람, 정정, 삭제, 처리 정지를 요청할 수 있습니다. 요청은 문의 채널을 통해 접수할 수 있으며, 관련 법령에 따라 처리됩니다.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-gray-900">7. 문의처</h2>
            <p>
              개인정보 관련 문의는 아래 담당자에게 연락 바랍니다. (실제 운영 정보로 교체하세요)
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li>담당자: 개인정보 보호 담당자</li>
              <li>연락처: 02-123-4567</li>
              <li>이메일: contact@example.com</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Privacy;
