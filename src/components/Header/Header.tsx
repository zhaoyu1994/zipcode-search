import './Header.scss';

function Header() {
    return (
        <header className="header">
            <div className="header__container">
                <div className="header__brand">
                    <div className="header__logo">
                        <span>〒</span>
                    </div>

                    <span className="header__title">
                        ZIP FINDER
                    </span>
                </div>

                <span className="header__subtitle">
                    ADDRESS SEARCH
                </span>
            </div>
        </header>
    );
}

export default Header;
