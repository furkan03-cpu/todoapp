
const router = express.Router();
    router.post("/create", async (req,res) => {
      const createdTodo = await (await Todo.create(req.body)).save();
        res.json(createdTodo); 
    });
// yeni özellik tamamlama durumunu switchliyo
router.patch("/toggle/:id", async (req, res) => {
    const todoId = req.params.id;
    const todo = await Todo.findById(todoId);
    if (!todo) {
        return res.status(404).json({ error: "Todo not found" });
    }
    const updatedTodo = await Todo.findByIdAndUpdate(
        todoId, 
        { completed: !todo.completed },
        { new: true }
    ); 
    res.json(updatedTodo);
});
          router.patch("update/:id", async (req, res) => {
            const todoId =req.params.id;
            const updatedTodo = await Todo.findByIdAndUpdate(todoId, req.body,{
                    new: true,
                });
                res.json(updatedTodo);
            });
            
            router.delete("/delete/:id", async (req,res) =>{
                const todoId= req.params.id;
                const deletedTodo = await Todo.findByAndDelete(todoId);
                res.json(deletedTodo);
            })

            module.exports = router;

