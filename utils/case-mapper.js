const { catalog, caseMap } = require('../data/cases');

function getAllCases() {
  return catalog.slice();
}

function getCaseById(id) {
  return caseMap[id] || null;
}

function getFeaturedCases(limit) {
  return catalog.slice(0, limit || 3);
}

function getFilterOptions() {
  const grades = ['all'];
  const regions = ['all'];
  const types = ['all', 'exam-analysis', 'exam-insights'];

  catalog.forEach((item) => {
    if (grades.indexOf(item.grade) === -1) {
      grades.push(item.grade);
    }
    if (regions.indexOf(item.region) === -1) {
      regions.push(item.region);
    }
  });

  return { grades, regions, types };
}

function filterCases(filters) {
  return catalog.filter((item) => {
    const typeOk = !filters.type || filters.type === 'all' || item.type === filters.type;
    const gradeOk = !filters.grade || filters.grade === 'all' || item.grade === filters.grade;
    const regionOk = !filters.region || filters.region === 'all' || item.region === filters.region;
    return typeOk && gradeOk && regionOk;
  });
}

function getMaterials(caseId, role) {
  const examCase = getCaseById(caseId);
  if (!examCase) {
    return [];
  }

  const groups = [];
  if (role === 'all' || role === 'public') {
    groups.push({ key: 'public', title: '公开速览', items: examCase.materials.public || [] });
  }
  if (role === 'all' || role === 'parent') {
    groups.push({ key: 'parent', title: '家长资料', items: examCase.materials.parent || [] });
  }
  if (role === 'all' || role === 'student') {
    groups.push({ key: 'student', title: '学生资料', items: examCase.materials.student || [] });
  }
  return groups.filter((group) => group.items.length > 0);
}

module.exports = {
  getAllCases,
  getCaseById,
  getFeaturedCases,
  getFilterOptions,
  filterCases,
  getMaterials,
};