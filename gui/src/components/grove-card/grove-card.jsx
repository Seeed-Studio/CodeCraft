import React from 'react';
import PropTypes from 'prop-types';
import styles from './grove-card.css';

const GroveCard = props => {
    const card = props.card;
    return (
        <div className={styles.menu} onClick={props.onClose}>
            <div
                className={styles.panel}
                role="dialog"
                aria-label={card.name}
                onClick={event => event.stopPropagation()}
            >
                <div className={styles.title}>{card.name}</div>
                <p className={styles.sentence}>{card.sentence}</p>
                <p className={styles.port}>{card.port}</p>
                {card.library ? (
                    <p className={styles.library}>Library {card.library}</p>
                ) : null}
                <div className={styles.actions}>
                    <a
                        className={styles.wiki}
                        href={card.wiki}
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        Open Seeed wiki
                    </a>
                    <button type="button" className={styles.close} onClick={props.onClose}>
                        Close
                    </button>
                </div>
            </div>
        </div>
    );
};

GroveCard.propTypes = {
    card: PropTypes.shape({
        name: PropTypes.string,
        sentence: PropTypes.string,
        port: PropTypes.string,
        library: PropTypes.string,
        wiki: PropTypes.string
    }).isRequired,
    onClose: PropTypes.func.isRequired
};

export default GroveCard;
