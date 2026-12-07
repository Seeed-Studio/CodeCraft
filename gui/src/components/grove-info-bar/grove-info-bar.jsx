import React from 'react';
import PropTypes from 'prop-types';
import styles from './grove-info-bar.css';

const GroveInfoBar = props => {
    const card = props.card;
    const notices = props.notices || [];
    return (
        <div className={styles.bar}>
            <section className={styles.sensor} aria-label="Sensor info">
                <div className={styles.kicker}>Sensor info</div>
                {card ? (
                    <div className={styles.body}>
                        <div className={styles.name}>{card.name}</div>
                        <p className={styles.sentence}>{card.sentence}</p>
                        <div className={styles.meta}>
                            <span>{card.port}</span>
                            {card.library ? <span>Library {card.library}</span> : null}
                            <a href={card.wiki} target="_blank" rel="noopener noreferrer">
                                Open Seeed wiki
                            </a>
                        </div>
                    </div>
                ) : (
                    <p className={styles.empty}>Hover a Grove block.</p>
                )}
            </section>
            <section className={styles.notices} aria-label="Notices">
                <div className={styles.kicker}>Notices</div>
                {notices.length ? (
                    <ul>
                        {notices.map(name => (
                            <li key={name}>No free port for {name}.</li>
                        ))}
                    </ul>
                ) : (
                    <p className={styles.empty}>No notices.</p>
                )}
            </section>
        </div>
    );
};

GroveInfoBar.propTypes = {
    card: PropTypes.shape({
        name: PropTypes.string,
        sentence: PropTypes.string,
        port: PropTypes.string,
        library: PropTypes.string,
        wiki: PropTypes.string
    }),
    notices: PropTypes.arrayOf(PropTypes.string)
};

export default GroveInfoBar;
