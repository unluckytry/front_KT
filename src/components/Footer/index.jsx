import React from 'react'
import instagram from '../../assets/icons/instagram.svg'
import whatsapp from '../../assets/icons/whatsapp.svg'
import styles from './Footer.module.css'

const address = 'Dubininskaya Ulitsa, 96, Moscow, Russia, 115093'
const maps = `https://www.google.com/maps?q=${encodeURIComponent(address)}`

export default function Footer() {
  return (
    <footer className={`container ${styles.footer}`}>
      <h2>Contact</h2>
      <div className={styles.grid}>
        <div className={styles.tile}>
          <p>Phone</p>
          <a href="tel:+74993506604">+7 (499) 350-66-04</a>
        </div>
        <div className={styles.tile}>
          <p>Socials</p>
          <div className={styles.socials}>
            <a href="https://www.instagram.com/ithub.ru/" aria-label="Instagram"><img src={instagram} alt="" width="32" height="32" /></a>
            <a href="https://wa.me/74993506604" aria-label="WhatsApp"><img src={whatsapp} alt="" width="32" height="32" /></a>
          </div>
        </div>
        <div className={styles.tile}>
          <p>Address</p>
          <a href={maps} target="_blank" rel="noreferrer">{address}</a>
        </div>
        <div className={styles.tile}>
          <p>Working Hours</p>
          <span>24 hours a day</span>
        </div>
      </div>
      <iframe className={styles.map} title="Garden Shop location in Moscow"
        src={`${maps}&output=embed`} loading="lazy" referrerPolicy="no-referrer" />
    </footer>
  )
}
