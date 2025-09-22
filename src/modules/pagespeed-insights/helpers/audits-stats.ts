import {
  CategoryKey,
  SimplifiedAudit,
} from '@/lib/helpers/filterAuditPerCatefory';

export const AuditStats = (audits: Record<CategoryKey, SimplifiedAudit[]>) => {
  const Stats = {
    totalAudits: 0,
    passedAudits: 0,
    failedAudits: 0,
    warningAudits: 0,
    notApplicableAudits: 0,
  };

  Object.values(audits || {}).forEach((category) => {
    category.forEach((audit) => {
      Stats.totalAudits += 1;
      if (audit.scoreDisplayMode === 'notApplicable') {
        Stats.notApplicableAudits += 1;
      } else if (audit.score && audit.score >= 0.9) {
        Stats.passedAudits += 1;
      } else if (audit.score && audit.score >= 0.5) {
        Stats.warningAudits += 1;
      } else {
        Stats.failedAudits += 1;
      }
    });
  });

  return Stats;
};

export const SingleAuditStats = (audit: SimplifiedAudit[]) => {
  const Stats = {
    totalAudits: 0,
    passedAudits: 0,
    failedAudits: 0,
    warningAudits: 0,
    notApplicableAudits: 0,
  };

  audit.map((a) => {
    if (a.scoreDisplayMode === 'notApplicable') {
      Stats.notApplicableAudits += 1;
    } else if (a.score && a.score >= 0.9) {
      Stats.passedAudits += 1;
    } else if (a.score && a.score >= 0.5) {
      Stats.warningAudits += 1;
    } else {
      Stats.failedAudits += 1;
    }
  });

  return Stats;
};
