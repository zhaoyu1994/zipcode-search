import { useEffect, useState } from 'react';
import Header from './components/Header/Header';
import SearchForm from './components/SearchForm/SearchForm';
import SearchResult from './components/SearchResult/SearchResult';
import HistoryCarousel from './components/HistoryCarousel/HistoryCarousel';
import { searchAddressByZipCode } from './services/zipcodeService';
import type { ZipCodeResult } from './types/zipcode';
import type { SearchHistoryItem } from './types/searchHistory';

function App() {
    const [results, setResults] = useState<ZipCodeResult[]>([]);
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [history, setHistory] = useState<SearchHistoryItem[]>(() => {
        try {
            const savedHistory = localStorage.getItem('zipcode-search-history');

            if (!savedHistory) {
                return [];
            }

            const parsedHistory: unknown = JSON.parse(savedHistory);

            return Array.isArray(parsedHistory) ? parsedHistory : [];
        } catch {
            return [];
        }
    });

    useEffect(() => {
        try {
            localStorage.setItem(
                'zipcode-search-history',
                JSON.stringify(history),
            );
        } catch {
            // ストレージへの保存に失敗した場合は何もしない
        }
    }, [history]);

    const handleSearch = async (zipCode: string) => {
        setIsLoading(true);
        setError('');
        setResults([]);

        try {
            const data = await searchAddressByZipCode(zipCode);

            if (data.length === 0) {
                setError('該当する住所が見つかりませんでした。');
                return;
            }

            setResults(data);

            const historyItem: SearchHistoryItem = {
                id: `${zipCode}-${Date.now()}`,
                zipCode,
                results: data,
                searchedAt: new Date().toISOString(),
            };

            setHistory((prevHistory) => [
                historyItem,
                ...prevHistory,
            ]);

        } catch (error) {
            const message =
                error instanceof Error
                    ? error.message
                    : '予期しないエラーが発生しました。';

            setError(message);
        } finally {
            setIsLoading(false);
        }
    };

    const handleDeleteHistory = (id: string) => {
        setHistory((prevHistory) =>
            prevHistory.filter((item) => item.id !== id),
        );
    };

    const handleClearHistory = () => {
        setHistory([]);
    };

    return (
        <>
            <Header />

            <main className="app">
                <section className="app__intro">
                    <h1 className="app__title">
                        郵便番号から住所を検索
                    </h1>

                    <p className="app__description">
                        郵便番号を入力するだけで、住所を簡単に検索できます。
                    </p>
                </section>

                <SearchForm onSearch={handleSearch} isLoading={isLoading} />

                {isLoading && (
                    <div className="app__loading" role="status">
                        <span className="app__loading-indicator" />
                        <span>住所を検索しています...</span>
                    </div>
                )}

                {error && (
                    <div className="app__error" role="alert">
                        <span className="app__error-title">
                            検索できませんでした
                        </span>
                        <p>{error}</p>
                    </div>
                )}

                <SearchResult results={results} />
                <HistoryCarousel
                    history={history}
                    onDelete={handleDeleteHistory}
                    onClear={handleClearHistory}
                />
            </main>
        </>
    );
}

export default App;
