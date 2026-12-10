
import { useState } from 'react';
import './SearchForm.scss';

type SearchFormProps = {
    onSearch: (zipCode: string) => void;
    isLoading: boolean;
};

function SearchForm({ onSearch, isLoading }: SearchFormProps) {
    const [zipCode, setZipCode] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        // 郵便番号のハイフンを除去する
        const normalizedZipCode = zipCode.replace(/-/g, '');

        // 郵便番号が7桁の数字であることを検証する
        if (!/^\d{7}$/.test(normalizedZipCode)) {
            setError('郵便番号は7桁の数字で入力してください。');
            return;
        }

        setError('');
        onSearch(normalizedZipCode);
    };

    return (
        <form className="search-form" onSubmit={handleSubmit}>
            <label className="search-form__label" htmlFor="zipCode">
                郵便番号
            </label>

            <div className="search-form__controls">
                <input
                    id="zipCode"
                    className="search-form__input"
                    type="text"
                    value={zipCode}
                    onChange={(event) => setZipCode(event.target.value)}
                    placeholder="例：1000001"
                    maxLength={8}
                />

                <button
                    className="search-form__button"
                    type="submit"
                    disabled={isLoading}
                >
                    {isLoading ? '検索中...' : '検索する'}
                </button>
            </div>

            {error && (
                <p className="search-form__error" role="alert">
                    {error}
                </p>
            )}
        </form>
    );
}

export default SearchForm;
