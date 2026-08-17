import express from 'express';
import db from '../services/db.js';

const router = express.Router();

const fetchData = async () => {
  const result = await db.query(
    'SELECT * FROM items ORDER BY title ASC'
  );
  return result.rows;
};

router.get("/", async (req, res, next) => {
  try {
    const data = await fetchData();

    res.render("index", {
      listTitle: "Today",
      listItems: data,
    });
  } catch (err) {
    next(err);
  }
});

router.post("/add", async (req, res, next) => {
  try {
    const item = req.body.newItem;

    const result = await db.query(
      'INSERT INTO items (title) VALUES ($1)',
      [item.replace(/\b\w/g, char => char.toUpperCase())]
    );

    res.redirect("/");
  } catch (err) {
    next(err)
  }
});

router.post("/edit", async (req, res, next) => {
  try {
    const { updatedItemTitle, updatedItemId } = req.body;

    const result = await db.query(
      'UPDATE items SET title = $1 WHERE id = $2',
      [updatedItemTitle.replace(/\b\w/g, char => char.toUpperCase()), updatedItemId]
    );

    res.redirect('/');
  } catch (err) {
    next(err);
  }
});

router.post("/delete", async (req, res, next) => {
  try {
    const { deleteItemId } = req.body;

    const result = await db.query(
      'DELETE FROM items WHERE id = $1',
      [deleteItemId]
    );
    res.redirect('/');
  } catch (err) {
    next(err);
  }
});

export default router;