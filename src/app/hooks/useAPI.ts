import { useState, useCallback } from 'react';
import axios, { AxiosRequestConfig, AxiosResponse } from 'axios';

interface UseApiResult<T> {
  data: T | null;
  list: T | null;
  loading: boolean;
  error: string | null;
  sendRequest: (config?: AxiosRequestConfig) => Promise<{
    data?: T;
    error?: string;
  }>;
  response?: AxiosResponse;
  resetState: () => void;
  setError: React.Dispatch<React.SetStateAction<string | null>>;
}

export function useApi<T>(initialConfig: AxiosRequestConfig): UseApiResult<T> {
  const [data, setData] = useState<T | null>(null);
  const [list, setList] = useState<T | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [response, setResponse] = useState<AxiosResponse | undefined>();

  const sendRequest = useCallback(
    async (
      config?: AxiosRequestConfig
    ): Promise<{ data?: T; error?: string }> => {
      setLoading(true);
      setError(null);

      try {
        const mergedConfig = { ...initialConfig, ...config };
        const response: AxiosResponse = await axios(mergedConfig);
        const responseData = await response.data;

        setData({ ...responseData.data });
        setList(responseData.data);
        setResponse(response);
        return { data: responseData.data };
      } catch (err: any) {
        const errorMessage =
          err.response?.data?.message || err.message || 'An error occurred';
        setError(errorMessage);
        setData(null);
        setList(null);
        setResponse(err.response);
        return { error: errorMessage };
      } finally {
        setLoading(false);
      }
    },
    [initialConfig]
  );

  const resetState = () => {
    setData(null);
    setList(null);
    setResponse(undefined);
  };

  return {
    data,
    list,
    loading,
    error,
    sendRequest,
    response,
    resetState,
    setError,
  };
}
