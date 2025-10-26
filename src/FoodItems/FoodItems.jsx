
import React, { Component } from 'react';
import Manucard from '../ManuCard/Manucard';
import { evangadiFood } from "../constants/data";
import style  from'./FoodItems.module.css'; // Assuming you have a CSS file for styling
export default class FoodItems extends Component {
  render() {
    

    return (
      <>
        <div className={style.foodscontainer}>
          {evangadiFood?.map((items, index) => {
            // fixed spelling: description
            const { imageLink, title, price, description } = items;
            return (
              <Manucard
                key={index}
                imageLink={imageLink}
                title={title}
                price={price}
                description={description.substring(0,225)}
              />
            );
          })}
        </div>
      </>
    );
  }
}
