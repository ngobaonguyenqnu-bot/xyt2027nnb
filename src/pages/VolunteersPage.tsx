import React from 'react';
import { MEDIA_ASSETS, VOLUNTEER_PROFILES, VOLUNTEER_TEAMS } from '../data/seedData';
import { BrocadeDivider, PageHeroBanner, SafeImage } from '../components/CampaignVisuals';

const TONE_CLASSES = {
  crimson: 'bg-[#7A1622] text-[#E5C773]',
  gold: 'bg-[#C99A2E] text-[#231A17]',
  forest: 'bg-[#244F38] text-[#FBF8F3]',
} as const;

export function VolunteersPage() {
  const [selectedTeam, setSelectedTeam] = React.useState('Tất cả');

  const teamOptions = ['Tất cả', ...VOLUNTEER_TEAMS.map((t) => t.name)];
  const visibleProfiles =
    selectedTeam === 'Tất cả'
      ? VOLUNTEER_PROFILES
      : VOLUNTEER_PROFILES.filter((p) => p.team === selectedTeam);

  return (
    <div>
      <PageHeroBanner
        kicker="Đội ngũ tình nguyện viên"
        title="68 trái tim trẻ cùng chung một chuyến xe về Làng Châu"
        subtitle="Những con người bình dị từ nhiều ban chuyên môn, cùng góp sức, góp thời gian và tình cảm để mùa xuân 2027 thêm ấm áp."
        imageUrl={MEDIA_ASSETS.giftConvoy}
      />

      {/* Collective story */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <div className="group aspect-[16/10] overflow-hidden rounded-[14px] bg-[#EBE4D7] border border-[#E6D7BC]/70 shadow-[0_6px_20px_rgba(36,23,20,0.06)]">
              <SafeImage
                src={MEDIA_ASSETS.culturalBonfire}
                alt="Tập thể tình nguyện viên Xuân Yêu Thương 2027 bên nhà rông"
                className="w-full h-full object-cover rounded-[14px] transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <p className="font-serif italic text-xs text-[#6A5D56] mt-2.5">
              Khoảnh khắc quây quần giữa tập thể tình nguyện viên và bà con tại sân Nhà rông Làng Châu.
            </p>
          </div>
          <div className="lg:col-span-5 space-y-5">
            <p className="text-xs tracking-[0.18em] uppercase text-[#7A1622] font-medium">
              Tinh thần tập thể
            </p>
            <h2 className="font-serif text-3xl font-semibold text-[#231A17] leading-tight">
              Đi cùng nhau để mỗi việc nhỏ đều trở nên ý nghĩa
            </h2>
            <p className="text-base leading-[1.8] text-[#453933]">
              Từ những buổi họp đội hình cuối tuần, các buổi tập huấn kỹ năng an toàn, đêm gói quà rộn ràng đến những bước chân vượt đường đèo sương sớm – mọi thành viên đều chung một tinh thần trách nhiệm, kỷ luật và yêu thương.
            </p>
          </div>
        </div>
      </section>

      {/* Specialized teams */}
      <section className="bg-[#F3ECE1] py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12">
            <p className="text-xs tracking-[0.18em] uppercase text-[#7A1622] font-medium mb-2">
              Cơ cấu đội hình
            </p>
            <h2 className="font-serif text-3xl font-semibold text-[#231A17]">
              Ban Chủ nhiệm &amp; các ban chuyên môn
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10">
            {VOLUNTEER_TEAMS.map((team, idx) => (
              <div key={team.name} className="border-t border-[#CBBBA5] pt-5 space-y-2">
                <p className="text-xs text-[#7A1622] font-medium">
                  0{idx + 1} · {team.members}
                </p>
                <h3 className="font-serif text-xl font-semibold text-[#231A17]">
                  {team.name}
                </h3>
                <p className="text-sm leading-relaxed text-[#4F433D]">
                  {team.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Member profile cards */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="flex flex-col gap-6 mb-12">
          <div>
            <p className="text-xs tracking-[0.18em] uppercase text-[#7A1622] font-medium mb-2">
              Gương mặt tiêu biểu
            </p>
            <h2 className="font-serif text-3xl font-semibold text-[#231A17]">
              Những người giữ lửa cho hành trình
            </h2>
          </div>

          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Lọc theo ban chuyên môn">
            {teamOptions.map((team) => {
              const active = selectedTeam === team;
              return (
                <button
                  key={team}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedTeam(team)}
                  className={`btn-press px-4 py-2 min-h-[40px] text-xs font-semibold whitespace-nowrap rounded-[10px] ${
                    active
                      ? 'bg-[#8F1725] text-[#FFF8EC] shadow-sm'
                      : 'text-[#5A4E47] hover:bg-[#F6ECDA] hover:text-[#8F1725]'
                  }`}
                >
                  {team}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {visibleProfiles.map((member) => (
            <article
              key={member.id}
              className="card-soft bg-[#FFFDF8] p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-4 mb-5">
                  <div
                    className={`w-16 h-16 shrink-0 rounded-[12px] flex items-center justify-center font-serif text-xl font-semibold tracking-wide shadow-sm ${TONE_CLASSES[member.tone]}`}
                    aria-hidden="true"
                  >
                    {member.initials}
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-serif text-xl font-semibold text-[#231A17] truncate">
                      {member.fullName}
                    </h3>
                    <p className="text-xs font-medium text-[#7A1622] mt-0.5">
                      {member.role}
                    </p>
                    <p className="text-xs text-[#6A5D56] mt-0.5">
                      {member.yearsActive}
                    </p>
                  </div>
                </div>
                <p className="text-xs text-[#6A5D56] mb-3">{member.team}</p>
                <p className="text-sm leading-relaxed text-[#3F342F]">
                  {member.duty}
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-[#EAE0D2]">
                <p className="font-serif italic text-xs text-[#5A4E47] leading-relaxed">
                  “{member.memory}”
                </p>
              </div>
            </article>
          ))}
        </div>

        <BrocadeDivider className="mt-20" />
      </section>
    </div>
  );
}
