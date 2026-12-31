/**
 * 云开发预留适配层（v1.3.0 默认关闭，彻底纯本地运行零费用）
 *
 * 设计目的：
 * 1. 当前纯本地阶段：ENABLE_CLOUD = false，绝不调用 wx.cloud.init 或发起网络，
 *    确保「隐私协议：纯本地零上传」100% 属实，不触发审核与后续月费风险。
 * 2. 未来 2.0 升级：若决定启用 math-mistake-prod 云端题库热更或收藏同步，
 *    只需把 ENABLE_CLOUD 改为 true 并补齐对应云函数，业务页面零改动。
 */

const ENABLE_CLOUD = false;

function initIfEnabled(globalData) {
  if (!ENABLE_CLOUD) {
    if (globalData) globalData.cloudReady = false;
    return false;
  }
  try {
    if (typeof wx !== "undefined" && wx.cloud) {
      wx.cloud.init({
        env: (globalData && globalData.cloudEnv) || "math-mistake-prod",
        traceUser: false
      });
      if (globalData) globalData.cloudReady = true;
      return true;
    }
  } catch (err) {
    console.warn("[cloud-adapter] init failed, fallback to local mode:", err);
  }
  if (globalData) globalData.cloudReady = false;
  return false;
}

/** 预留：拉取云端增量错题卡（当前直接返回本地数据） */
function fetchCardsWithFallback(localCards) {
  return Promise.resolve({
    source: "local",
    cards: localCards
  });
}

/** 预留：同步本地学习档案（当前空操作） */
function syncProfileSnapshot() {
  return Promise.resolve({ synced: false, mode: "local-only" });
}

module.exports = {
  ENABLE_CLOUD,
  initIfEnabled,
  fetchCardsWithFallback,
  syncProfileSnapshot
};
