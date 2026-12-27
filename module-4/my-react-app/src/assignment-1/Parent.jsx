import Child from './Child';

function Parent(props) {
  return (
    <div>
      <Child name={props.name} />
    </div>
  );
}

export default Parent;