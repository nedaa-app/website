/**
 * The desktop run never picks the phone-sized screenshots, so the page-weight
 * budget is checked again at Lighthouse's default mobile emulation.
 */
const base = require('./lighthouserc.cjs');
const { assertions } = base.ci.assert;

/** @type {import('@lhci/cli').LHCI} */
module.exports = {
  ci: {
    collect: {
      ...base.ci.collect,
      settings: {},
    },
    assert: {
      assertions: Object.fromEntries(
        Object.entries(assertions).filter(([key]) => key.startsWith('resource-summary:')),
      ),
    },
    upload: base.ci.upload,
  },
};
