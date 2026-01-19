import React from 'react';
import styles from '@/styles/components/Circle.module.css'

export const Circle = ({size}:{size: number}) => {
    return <div className={styles.circle} style={{width: size, height: size}} />
}