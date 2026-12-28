'use client'
import { QueryClientProvider, type QueryKey } from '@tanstack/react-query'
import type * as React from 'react'
import { useState } from 'react'
import { getQueryClient } from './get-query-client'

/** Data the server already fetched (menu, footer categories), so it is in the first HTML. */
export type QuerySeed = { key: QueryKey; data: unknown }

export default function Providers({ children, seed = [] }: { children: React.ReactNode; seed?: QuerySeed[] }) {
    const queryClient = getQueryClient()

    // Runs once, before the children render, on the server and in the browser.
    useState(() => {
        for (const { key, data } of seed) {
            if (data != null && queryClient.getQueryData(key) === undefined) {
                queryClient.setQueryData(key, data)
            }
        }
        return null
    })

    return (
        <QueryClientProvider client={queryClient}>
            {children}
        </QueryClientProvider>
    )
}
