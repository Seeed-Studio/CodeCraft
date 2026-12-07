import React from 'react';
import classNames from 'classnames';
import expansionArt from './expansion-board.svg';
import shieldArt from './grove-shield.svg';
import xiaoArt from './xiao-esp32s3.svg';
import {
    getSnapshot,
    listBoards,
    setBoard,
    subscribe
} from '../../lib/xiao-grove-ports.js';
import styles from './xiao-board.css';

const ART = {
    expansion: expansionArt,
    shield: shieldArt
};

class XiaoBoard extends React.Component {
    constructor (props) {
        super(props);
        this.state = {snapshot: getSnapshot()};
        this.onPorts = this.onPorts.bind(this);
    }

    componentDidMount () {
        this.unsubscribe = subscribe(this.onPorts);
    }

    componentWillUnmount () {
        if (this.unsubscribe) this.unsubscribe();
    }

    onPorts (snapshot) {
        this.setState({snapshot: snapshot});
    }

    render () {
        const snapshot = this.state.snapshot;
        if (snapshot.family === 'wio') return null;
        const art = ART[snapshot.boardId] || expansionArt;
        const xiao = snapshot.xiao;
        return (
            <div className={styles.board}>
                <div className={styles.switcher}>
                    {listBoards().map(board => (
                        <button
                            key={board.id}
                            type="button"
                            className={classNames(styles.switch, {
                                [styles.switchOn]: board.id === snapshot.boardId
                            })}
                            onClick={() => setBoard(board.id)}
                        >
                            {board.name}
                        </button>
                    ))}
                </div>
                <div
                    className={styles.portrait}
                    style={{
                        '--ow': snapshot.art.w,
                        '--oh': snapshot.art.h
                    }}
                >
                    <div className={styles.spin}>
                        <img className={styles.art} src={art} alt={snapshot.boardName} />
                        <div
                            className={styles.xiao}
                            style={{
                                left: `${xiao.left}%`,
                                top: `${xiao.top}%`,
                                width: `${xiao.width}%`,
                                height: `${xiao.height}%`
                            }}
                        >
                            <img src={xiaoArt} alt="XIAO ESP32S3" />
                        </div>
                        {snapshot.ports.map(port => (
                            <div
                                key={port.id}
                                className={classNames(styles.slot, {
                                    [styles.slotBusy]: Boolean(port.occupant)
                                })}
                                style={{left: `${port.x}%`, top: `${port.y}%`}}
                            >
                                {port.occupant || port.label}
                            </div>
                        ))}
                    </div>
                </div>
                {snapshot.unassigned.length > 0 ? (
                    <div className={styles.unassigned}>
                        Senza porta: {snapshot.unassigned.join(', ')}
                    </div>
                ) : null}
            </div>
        );
    }
}

export default XiaoBoard;
