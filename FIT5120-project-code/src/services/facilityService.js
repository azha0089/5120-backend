import api from './api'

const facilityService = {
  // 获取附近的设施
  getNearbyFacilities: (latitude, longitude, page = 1, limit = 20) => {
    console.log('getNearbyFacilities')
    console.log(latitude, longitude)
    return api.get('/facilities/nearby', {
      params: { latitude, longitude, page, limit }
    })
  },

  // 获取设施详情
  getFacilityDetail: (id) => {
    return api.get(`/facilities/${id}`)
  },

  // 普通搜索（不带筛选条件）
  searchFacilities: (query, filters = {}) => {
    return api.get('/facilities/search', {
      params: { ...query, ...filters }
    })
  },

  // ✅ 根据筛选条件搜索设施
  searchFacilitiesWithFilters: (filterParams) => {
    console.log('facilityService: 发送筛选请求', filterParams);

    // 转换参数：前端 filters.chinese → 后端 chineseOnly
    const params = {
      latitude: filterParams.latitude,
      longitude: filterParams.longitude,
      page: filterParams.page,
      limit: filterParams.limit,
      distance: filterParams.distance,
      minRating: filterParams.minRating,
      openNow: filterParams.openNow,
      chineseOnly: filterParams.chinese ? 'true' : 'false'  // 🔑 关键改动
    }

    return api.get('/facilities/search', { params })
  }
}

export default facilityService
