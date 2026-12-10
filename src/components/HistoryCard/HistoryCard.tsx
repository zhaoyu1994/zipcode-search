import type { SearchHistoryItem } from '../../types/searchHistory';
import './HistoryCard.scss';

type HistoryCardProps = {
    item: SearchHistoryItem;
    onDelete: (id: string) => void;
};

function HistoryCard({ item, onDelete }: HistoryCardProps) {
    const formattedDate = new Date(item.searchedAt).toLocaleString(
        'ja-JP',
        {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
            hour: '2-digit',
            minute: '2-digit',
        },
    );

    return (
        <article className="history-card">
            <div className="history-card__header">
                <span className="history-card__zipcode">
                    〒{item.zipCode}
                </span>

                <time
                    className="history-card__date"
                    dateTime={item.searchedAt}
                >
                    {formattedDate}
                </time>
                <button
                    className="history-card__delete"
                    type="button"
                    onClick={() => onDelete(item.id)}
                    aria-label={`${item.zipCode}の検索履歴を削除`}
                >
                    削除
                </button>
            </div>

            <div className="history-card__addresses">
                {item.results.map((result) => (
                    <p
                        className="history-card__address"
                        key={`${result.prefcode}-${result.address1}-${result.address2}-${result.address3}`}
                    >
                        {result.address1}
                        {result.address2}
                        {result.address3}
                    </p>
                ))}
            </div>
        </article>
    );
}

export default HistoryCard;
