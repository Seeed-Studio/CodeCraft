import React from 'react';
import classNames from 'classnames';
import wioArt from '../../lib/libraries/devices/wio-terminal.svg';
import xiaoArt from '../xiao-board/xiao-esp32s3.svg';
import {getSnapshot, setFamily, subscribe} from '../../lib/xiao-grove-ports.js';
import styles from './board-family.css';

const CHOICES = [
    {id: 'xiao', name: 'XIAO ESP32S3', art: xiaoArt},
    {id: 'wio', name: 'Wio Terminal', art: wioArt}
];

class BoardFamily extends React.Component {
    constructor (props) {
        super(props);
        this.state = {
            family: getSnapshot().family || 'xiao',
            open: false
        };
        this.onPorts = this.onPorts.bind(this);
        this.openMenu = this.openMenu.bind(this);
        this.closeMenu = this.closeMenu.bind(this);
    }

    componentDidMount () {
        this.unsubscribe = subscribe(this.onPorts);
    }

    componentWillUnmount () {
        if (this.unsubscribe) this.unsubscribe();
    }

    onPorts (snapshot) {
        this.setState({family: snapshot.family || 'xiao'});
    }

    openMenu () {
        this.setState({open: true});
    }

    closeMenu () {
        this.setState({open: false});
    }

    choose (id) {
        setFamily(id);
        this.setState({open: false});
    }

    render () {
        const current = CHOICES.find(choice => choice.id === this.state.family) || CHOICES[0];
        return (
            <div className={styles.wrap}>
                <button
                    type="button"
                    className={styles.card}
                    onClick={this.openMenu}
                >
                    <img className={styles.icon} src={current.art} alt="" />
                    <span className={styles.name}>{current.name}</span>
                </button>
                {this.state.open ? (
                    <div className={styles.menu} onClick={this.closeMenu}>
                        <div
                            className={styles.panel}
                            onClick={event => event.stopPropagation()}
                        >
                            <div className={styles.title}>Scheda</div>
                            <div className={styles.choices}>
                                {CHOICES.map(choice => (
                                    <button
                                        key={choice.id}
                                        type="button"
                                        className={classNames(styles.choice, {
                                            [styles.choiceOn]: choice.id === this.state.family
                                        })}
                                        onClick={() => this.choose(choice.id)}
                                    >
                                        <img src={choice.art} alt="" />
                                        <span>{choice.name}</span>
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                ) : null}
            </div>
        );
    }
}

export default BoardFamily;
