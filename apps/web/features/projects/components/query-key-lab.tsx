'use client';

import { useQueryClient } from '@tanstack/react-query';


import {
    experimentKeys,
    useProjectQueryExperiment,
} from '../hooks/use-project-query-experiment';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export function QueryKeyLab() {
    const queryClient = useQueryClient();
    const queryCache = queryClient.getQueryCache();

    const cachedQueries = queryCache.getAll();
    const { all, list, detail } = useProjectQueryExperiment();

    async function invalidateAll() {
        await queryClient.invalidateQueries({
            queryKey: experimentKeys.all,
        });
    }

    async function invalidateLists() {
        await queryClient.invalidateQueries({
            queryKey: experimentKeys.list(),
        });
    }

    async function invalidateDetails() {
        await queryClient.invalidateQueries({
            queryKey: [...experimentKeys.all, 'detail'],
        });
    }

    async function invalidateExactLists() {
        await queryClient.invalidateQueries({
            queryKey: experimentKeys.list(),
            exact: true,
        });
    }

    const queries = [
        { name: 'All', query: all },
        { name: 'List', query: list },
        { name: 'Detail', query: detail },
    ];

    return (
        <Card>
            <CardHeader>
                <CardTitle>Query Key Lab</CardTitle>
            </CardHeader>

            <CardContent className="space-y-4">
                <div className="flex flex-wrap gap-2">
                    <Button onClick={invalidateAll}>Invalidate all</Button>
                    <Button variant="outline" onClick={invalidateLists}>
                        Invalidate lists
                    </Button>
                    <Button variant="outline" onClick={invalidateDetails}>
                        Invalidate details
                    </Button>
                    <Button variant="outline" onClick={invalidateExactLists}>
                        Invalidate exact lists
                    </Button>
                </div>

                <div className="space-y-3">
                    {queries.map(({ name, query }) => (
                        <div key={name} className="rounded-md border p-3">
                            <p className="text-sm text-muted-foreground">
                                Data: {query.data?.value ?? 'Loading...'}
                            </p>

                            <p className="text-sm">
                                Updated: {query.data?.updatedAt ?? '—'}
                            </p>

                            <p className="text-sm">
                                Fetching: {query.isFetching ? 'Yes' : 'No'}
                            </p>

                            <p className="text-sm">
                                Status: {query.isStale ? 'Stale' : 'Fresh'}
                            </p>
                        </div>
                    ))}
                </div>
            </CardContent>
            <p className="text-sm">
                Total cached queries: {cachedQueries.length}
            </p>
            <div className="space-y-2">
                {cachedQueries.map((query) => (
                    <div key={query.queryHash} className="rounded-md border p-3">
                        <p className="text-sm font-medium">
                            {JSON.stringify(query.queryKey)}
                        </p>

                        <p className="text-xs text-muted-foreground">
                            Hash: {query.queryHash}
                        </p>
                    </div>
                ))}
                
            </div>
        </Card>
    );
}