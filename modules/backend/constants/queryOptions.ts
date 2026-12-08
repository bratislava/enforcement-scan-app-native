import { queryOptions, skipToken } from '@tanstack/react-query'

import { clientApi } from '@/modules/backend/client-api'

export const getZoneSignPhotosOptions = () =>
  queryOptions({
    queryKey: ['ZoneSignPhotos'],
    queryFn: () => clientApi.scanControllerGetZoneSignPhotos(),
    select: (res) => res.data,
  })

// latest passport photo of one zone sign, from any inspector and any day
export const getZoneSignPassportPhotoOptions = (globalId?: string) =>
  queryOptions({
    queryKey: ['ZoneSignPassportPhoto', globalId],
    queryFn: globalId
      ? () => clientApi.scanControllerGetLatestZoneSignPassportPhoto(globalId)
      : skipToken,
    select: (res) => res.data.photo,
  })

export const getVehiclePropertiesOptions = (ecv?: string) =>
  queryOptions({
    queryKey: ['VehicleProperties', ecv],
    queryFn: ecv ? () => clientApi.scanControllerGetVehicleProperties(ecv) : skipToken,
    select: (res) => res.data,
  })

export const getMobileAppVersionOptions = () =>
  queryOptions({
    queryKey: ['MobileVersion'],
    queryFn: () => clientApi.systemControllerGetMobileAppVersion(),
    select: (res) => res.data,
  })

export const getOffencesOverview = () =>
  queryOptions({
    queryKey: ['OffencesOverview'],
    queryFn: () => clientApi.scanControllerOffenceOverview(),
    select: (res) => res.data.offences,
  })

export const getLicencePlateTicketsAndPermitsInfo = (ecv?: string) =>
  queryOptions({
    queryKey: ['LicencePlateTicketsPermitsInfo', ecv],
    queryFn: ecv ? () => clientApi.scanControllerTicketsAndPermits(ecv) : skipToken,
    select: (res) => res.data,
  })

export const getOffenceTypes = (date?: string) =>
  queryOptions({
    queryKey: ['OffenceTypes', date],
    queryFn: () => clientApi.scanControllerGetOffenceTypes(date),
    select: (res) => res.data,
  })
