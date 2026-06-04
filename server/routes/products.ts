import { Router } from "express"
import db from "../lib/db.js"
import { authMiddleware, adminMiddleware } from "../middleware/auth.js"

const router = Router()

// ✅ ADD PRODUCT (ADMIN)
router.post(
  "/",
  authMiddleware,
  adminMiddleware,
  async (req, res) => {
    const {
      name,
      description,
      price,
      original_price,
      image_url,
      category,
      stock
    } = req.body

    if (!name || !price) {
      return res.status(400).json({ message: "Missing required fields" })
    }

    try {
      await db.query(
        `
        INSERT INTO products (
          id,
          name,
          description,
          price,
          original_price,
          image_url,
          category,
          stock
        )
        VALUES (UUID(), ?, ?, ?, ?, ?, ?, ?)
        `,
        [
          name,
          description || null,
          price,
          original_price || null,
          image_url || null,
          category || null,
          stock ?? 100
        ]
      )

      res.status(201).json({ message: "Product added successfully" })
    } catch (err: any) {
      console.error("ADD PRODUCT ERROR:", err)
      res.status(500).json({
        message: "Failed to add product",
        error: err.message
      })
    }
  }
)
router.get("/:id", async (req, res) => {
  try {
    const productId = req.params.id

    const [rows]: any = await db.query(
      "SELECT * FROM products WHERE id = ?",
      [productId]
    )

    if (!rows.length) {
      return res.status(404).json({ message: "Product not found" })
    }

    res.json(rows[0])
  } catch (err) {
    console.error("Error fetching product:", err)
    res.status(500).json({ message: "Server error" })
  }
})
// ✅ UPDATE PRODUCT (ADMIN)
router.put(
  "/:id",
  authMiddleware,
  adminMiddleware,
  async (req, res) => {
    const { id } = req.params
    const {
      name,
      description,
      price,
      original_price,
      image_url,
      category,
      stock
    } = req.body

    try {
      const [result]: any = await db.query(
        `
        UPDATE products SET
          name = ?,
          description = ?,
          price = ?,
          original_price = ?,
          image_url = ?,
          category = ?,
          stock = ?
        WHERE id = ?
        `,
        [
          name,
          description,
          price,
          original_price,
          image_url,
          category,
          stock,
          id
        ]
      )

      if (result.affectedRows === 0) {
        return res.status(404).json({ message: "Product not found" })
      }

      res.json({ message: "Product updated successfully" })
    } catch (err: any) {
      console.error("UPDATE PRODUCT ERROR:", err)
      res.status(500).json({
        message: "Failed to update product",
        error: err.message
      })
    }
  }
)
// ✅ DELETE PRODUCT (ADMIN)
router.delete(
  "/:id",
  authMiddleware,
  adminMiddleware,
  async (req, res) => {
    const { id } = req.params

    try {
      const [result]: any = await db.query(
        "DELETE FROM products WHERE id = ?",
        [id]
      )

      if (result.affectedRows === 0) {
        return res.status(404).json({ message: "Product not found" })
      }

      res.json({ message: "Product deleted successfully" })
    } catch (err: any) {
      console.error("DELETE PRODUCT ERROR:", err)
      res.status(500).json({
        message: "Failed to delete product",
        error: err.message
      })
    }
  }
)



export default router
