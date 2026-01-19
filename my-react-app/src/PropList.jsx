
import React from 'react'

export default function PropList(props) 
{
    const category = props.category;
    const itemsList = props.items;

    const ListItems = itemsList.map(item => <li id={item.id}>{item.name}: &nbsp;</li>);

  return (
    <>
    <h3 className = "list-category">{category}</h3>
    <ol className="list-items">{ListItems}</ol>
    </>
  )
}
