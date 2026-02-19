import type { FetchOptions } from 'ofetch';

export interface IGetListData {
  id?: number | string;
  title?: string;
}

export type IGetListResponse = TResponseGeneralPaginated<IGetListData>;

export const getList: (params: Record<string, any>, options?: FetchOptions) => Promise<IGetListResponse> = (params, options = {}) => {
  return useNuxtApp().$api<IGetListResponse>('/v3/list', {
    ...(options || {}),
    params,
    method: 'get',
  });
};
