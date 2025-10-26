import React, { Component } from 'react'
import styles from './Manucard.module.css' // Assuming you have a CSS module for styling  ;


export default class Manucard extends Component {
  render() {
    // Destructhuring proops
   const { imageLink, title, price, description } = this.props; 
console.log(this.props.img);
    return (
      <>
     
           <div className="foods-container"> 
            <div className={styles.singlefood}>
              <div className="img">
                <img src={imageLink} alt="food" />
              </div>
              <div className={styles.titleprice}>
                <h3>{title}</h3>
                <p>{price}</p>
              </div>
              <div className={styles.fooddesc}>{description}</div>
            </div>
          </div>
      
      </>
    );
  }
}
