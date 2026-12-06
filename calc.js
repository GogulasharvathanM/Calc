function AppendNumber(x)
{
    document.getElementById('gs').value+=x;
}
function AppendOperator(y)
{
    document.getElementById('gs').value+=y;
}
function AC()
{
    document.getElementById('gs').value="";
}
function result()
{
    var expr=document.getElementById('gs').value;
    document.getElementById('gs').value=eval(expr);
}