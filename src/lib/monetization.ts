export const monetization = {
  membership: false,
  paidColumns: false,
  courses: false,
  pptDownloads: false,
  teachingDownloads: false,
  donations: false,
  ads: false,
  aiAssistant: false
};

export const monetizationSlots = [
  { key: "membership", title: "会员专区", enabled: monetization.membership },
  { key: "paidColumns", title: "付费专栏", enabled: monetization.paidColumns },
  { key: "courses", title: "课程销售", enabled: monetization.courses },
  { key: "pptDownloads", title: "PPT模板下载", enabled: monetization.pptDownloads },
  { key: "teachingDownloads", title: "教学资源下载", enabled: monetization.teachingDownloads },
  { key: "donations", title: "打赏功能", enabled: monetization.donations },
  { key: "ads", title: "广告位预留", enabled: monetization.ads }
];
