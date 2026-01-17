import React from 'react';

const Terms: React.FC = () => {
  return (
    <div className="py-24 bg-white min-h-screen">
      <div className="container mx-auto px-4 md:px-8 max-w-4xl">
        <h1 className="text-4xl font-extrabold mb-8 text-gray-900">이용약관</h1>

        <div className="p-4 bg-gray-50 border border-gray-100 rounded-xl text-sm text-gray-600 mb-10">
          본 문서는 랜딩페이지용 기본 템플릿입니다. 실제 운영 시에는 서비스 제공 범위, 책임 제한, 환불 정책(해당 시) 등을
          귀사의 정책에 맞게 수정하고, 필요한 경우 법률 전문가 검토를 권장합니다.
        </div>

        <div className="space-y-10 text-gray-700 leading-relaxed">
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-gray-900">1. 목적</h2>
            <p>
              본 약관은 Cert Roadmap(이하 "회사")이 제공하는 무료 진단 및 상담 안내 서비스(이하 "서비스")의 이용과 관련하여 회사와 이용자 간의 권리·의무 및 책임사항을 규정함을 목적으로 합니다.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-gray-900">2. 서비스 내용</h2>
            <ul className="list-disc pl-5 space-y-1">
              <li>기업인증 관련 기본 정보 제공(일반 안내)</li>
              <li>이용자가 입력한 정보를 바탕으로 한 1차 상담/진단 안내</li>
              <li>요청 시 후속 상담 연결 및 진행 안내</li>
            </ul>
            <p className="text-sm text-gray-500">
              서비스는 일반 정보 제공 목적이며, 제도/요건은 변경될 수 있습니다. 최종 적용은 관련 기관의 최신 공고 및 안내를 확인해야 합니다.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-gray-900">3. 이용자의 의무</h2>
            <ul className="list-disc pl-5 space-y-1">
              <li>신청/문의 시 정확한 정보를 제공해야 합니다.</li>
              <li>타인의 정보를 도용하거나 허위 정보를 입력해서는 안 됩니다.</li>
              <li>서비스 운영을 방해하는 행위를 해서는 안 됩니다.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-gray-900">4. 책임 제한</h2>
            <p>
              회사는 이용자에게 제공하는 정보가 정확하도록 노력하나, 제도 변경 또는 이용자 정보의 불충분 등으로 인해 발생하는 결과에 대해 법령이 허용하는 범위 내에서 책임을 제한할 수 있습니다.
              또한 회사는 특정 결과(인증 획득 등)를 보장하지 않습니다.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-gray-900">5. 지식재산권</h2>
            <p>
              서비스에 포함된 콘텐츠(문구, 디자인, 문서 등)의 저작권은 회사 또는 정당한 권리자에게 귀속됩니다. 이용자는 사전 허락 없이 이를 복제·배포·전송할 수 없습니다.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-gray-900">6. 약관의 변경</h2>
            <p>
              회사는 관련 법령을 위배하지 않는 범위에서 약관을 변경할 수 있습니다. 약관이 변경되는 경우 적용일 및 변경 사유를 서비스 내에 안내할 수 있습니다.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-gray-900">7. 문의처</h2>
            <p>
              서비스 이용과 관련한 문의는 아래 연락처로 접수해 주세요. (실제 운영 정보로 교체하세요)
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li>연락처: 02-123-4567</li>
              <li>이메일: contact@example.com</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Terms;
