import { useState, useRef } from 'react';
import type { SearchHistoryItem } from '../../types/searchHistory';
import HistoryCard from '../HistoryCard/HistoryCard';
import './HistoryCarousel.scss';

type HistoryCarouselProps = {
    history: SearchHistoryItem[];
    onDelete: (id: string) => void;
    onClear: () => void;
};

const ITEMS_PER_PAGE = 3;

function HistoryCarousel({
    history,
    onDelete,
    onClear,
}: HistoryCarouselProps) {
    const [currentPage, setCurrentPage] = useState(0);

    const pointerStartX = useRef<number | null>(null);

    const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
        pointerStartX.current = event.clientX;
    };

    const handlePointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
        if (pointerStartX.current === null) {
            return;
        }

        const distance = event.clientX - pointerStartX.current;

        // ドラッグ距離が一定以上の場合のみページを切り替える
        if (Math.abs(distance) >= 50) {
            if (distance < 0) {
                handleNext();
            } else {
                handlePrevious();
            }
        }

        pointerStartX.current = null;
    };

    const handlePointerCancel = () => {
        pointerStartX.current = null;
    };

    const pageCount = Math.ceil(history.length / ITEMS_PER_PAGE);

    const startIndex = currentPage * ITEMS_PER_PAGE;
    const currentItems = history.slice(
        startIndex,
        startIndex + ITEMS_PER_PAGE,
    );

    if (history.length === 0) {
        return null;
    }

    const handlePrevious = () => {
        setCurrentPage((prevPage) => Math.max(prevPage - 1, 0));
    };

    const handleNext = () => {
        setCurrentPage((prevPage) =>
            Math.min(prevPage + 1, pageCount - 1),
        );
    };

    return (
        <section className="history-carousel">
            <div className="history-carousel__header">
                <h2 className="history-carousel__title">
                    検索履歴
                </h2>

                <div className="history-carousel__navigation">
                    <button
                        className="history-carousel__clear"
                        type="button"
                        onClick={onClear}
                    >
                        履歴をすべて削除
                    </button>

                    <button
                        className="history-carousel__button"
                        type="button"
                        onClick={handlePrevious}
                        disabled={currentPage === 0}
                        aria-label="前のページ"
                    >
                        ‹
                    </button>

                    <button
                        className="history-carousel__button"
                        type="button"
                        onClick={handleNext}
                        disabled={currentPage === pageCount - 1}
                        aria-label="次のページ"
                    >
                        ›
                    </button>
                </div>
            </div>

            <div
                className="history-carousel__list"
                onPointerDown={handlePointerDown}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerCancel}
            >
                {currentItems.map((item) => (
                    <HistoryCard
                        key={item.id}
                        item={item}
                        onDelete={onDelete}
                    />
                ))}
            </div>
            {pageCount > 1 && (
                <div className="history-carousel__pagination">
                    {Array.from({ length: pageCount }, (_, index) => (
                        <button
                            key={index}
                            className={`history-carousel__indicator ${currentPage === index ? 'is-active' : ''
                                }`}
                            type="button"
                            onClick={() => setCurrentPage(index)}
                            aria-label={`${index + 1}ページ目`}
                            aria-current={currentPage === index ? 'page' : undefined}
                        />
                    ))}
                </div>
            )}
        </section>
    );
}

export default HistoryCarousel;
