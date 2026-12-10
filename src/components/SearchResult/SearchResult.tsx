import type { ZipCodeResult } from '../../types/zipcode';
import './SearchResult.scss';

type SearchResultProps = {
    results: ZipCodeResult[];
};

function SearchResult({ results }: SearchResultProps) {
    if (results.length === 0) {
        return null;
    }

    return (
        <section className="search-result">
            <h2 className="search-result__title">
                検索結果
            </h2>

            <div className="search-result__list">
                {results.map((result) => (
                    <article
                        className="search-result__item"
                        key={`${result.zipcode}-${result.address3}`}
                    >
                        <p className="search-result__zipcode">
                            〒{result.zipcode}
                        </p>

                        <p className="search-result__address">
                            {result.address1}
                            {result.address2}
                            {result.address3}
                        </p>

                        <p className="search-result__kana">
                            {result.kana1}
                            {result.kana2}
                            {result.kana3}
                        </p>
                    </article>
                ))}
            </div>
        </section>
    );
}

export default SearchResult;
