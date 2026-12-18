
"""add user relationships"""

from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


revision: str = '2d9c8a39c418'
down_revision: Union[str, Sequence[str], None] = None
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    connection = op.get_bind()

    for table in ('letters', 'date_plans'):
        inspector = sa.inspect(connection)

        columns = [
            column['name']
            for column in inspector.get_columns(table)
        ]

        foreign_keys = inspector.get_foreign_keys(table)

        has_foreign_key = any(
            fk.get('referred_table') == 'users'
            and fk.get('constrained_columns') == ['user_id']
            for fk in foreign_keys
        )

        index_name = f'ix_{table}_user_id'

        indexes = [
            index['name']
            for index in inspector.get_indexes(table)
        ]

        with op.batch_alter_table(
            table,
            recreate='always'
        ) as batch_op:

            if 'user_id' not in columns:
                batch_op.add_column(
                    sa.Column('user_id', sa.Integer(), nullable=True)
                )

            if not has_foreign_key:
                batch_op.create_foreign_key(
                    f'fk_{table}_user_id',
                    'users',
                    ['user_id'],
                    ['id']
                )

            if index_name not in indexes:
                batch_op.create_index(
                    index_name,
                    ['user_id'],
                    unique=False
                )


def downgrade() -> None:
    connection = op.get_bind()

    for table in ('date_plans', 'letters'):
        inspector = sa.inspect(connection)

        columns = [
            column['name']
            for column in inspector.get_columns(table)
        ]

        if 'user_id' not in columns:
            continue

        foreign_keys = inspector.get_foreign_keys(table)
        indexes = inspector.get_indexes(table)

        with op.batch_alter_table(
            table,
            recreate='always'
        ) as batch_op:

            for fk in foreign_keys:
                if (
                    fk.get('referred_table') == 'users'
                    and fk.get('constrained_columns') == ['user_id']
                    and fk.get('name')
                ):
                    batch_op.drop_constraint(
                        fk['name'],
                        type_='foreignkey'
                    )

            index_name = f'ix_{table}_user_id'

            if any(i['name'] == index_name for i in indexes):
                batch_op.drop_index(index_name)

            batch_op.drop_column('user_id')

